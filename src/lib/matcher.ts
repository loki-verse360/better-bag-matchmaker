import { ALTERNATIVES, CATEGORIES, type Alternative, type CategoryId, type Fit } from "@/data/alternatives";

/** Phrases and words that signal a purpose. Longer phrases are matched first. */
const INTENT_TERMS: Record<CategoryId, string[]> = {
  oily: ["oily food", "oil", "oily", "greasy", "grease", "ghee", "butter", "curry", "gravy", "fried", "fry", "biryani", "masala", "pakora", "samosa", "takeaway", "take away", "leftover", "meal", "tiffin", "lunch", "food", "sabzi", "dal"],
  liquid: ["liquid", "soup", "broth", "rasam", "sambar", "stew", "milk", "juice", "water", "drink", "beverage", "tea", "coffee", "sauce", "dal", "gravy", "chutney", "curd", "yogurt", "leak", "spill"],
  produce: ["produce", "vegetable", "veggie", "veg", "fruit", "greens", "salad", "potato", "onion", "tomato", "apple", "banana", "grocery", "groceries", "market", "farmer market", "grain", "rice", "bulk", "sabzi", "herb"],
  clothes: ["clothes", "clothing", "cloth", "garment", "shirt", "dress", "saree", "sari", "laundry", "shoe", "travel", "packing", "wardrobe", "textile", "outfit"],
  wet: ["wet waste", "food waste", "kitchen waste", "organic waste", "wet", "compost", "composting", "scrap", "peel", "kitchen bin", "biodegradable", "compostable", "rotten", "leftover food", "garden waste", "yard waste", "leaf", "leaves"],
  dry: ["dry waste", "recyclable", "recycling", "recycle", "garbage", "trash", "rubbish", "dustbin", "bin", "waste", "packaging", "cardboard", "carton", "can", "plastic bottle", "paper waste", "segregation", "segregate", "sort", "yard waste", "garden waste"],
  shopping: ["shopping", "shop", "grocery", "groceries", "supermarket", "store", "errand", "carry bag", "carrier", "tote", "everyday", "general", "mall", "books", "packaging"],
};

/** Normalise query text: lowercase, strip punctuation, collapse spaces, light singularisation. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map(singular)
    .join(" ");
}

function singular(word: string): string {
  if (word.length <= 3 || word.endsWith("ss")) return word;
  if (word === "groceries" || word === "leaves" || word === "clothes") return word;
  if (word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (/(ches|shes|xes|oes)$/.test(word)) return word.slice(0, -2);
  if (word.endsWith("s")) return word.slice(0, -1);
  return word;
}

const NORMALIZED_TERMS = (Object.keys(INTENT_TERMS) as CategoryId[]).flatMap((cat) =>
  INTENT_TERMS[cat].map((term) => ({ cat, term: normalize(term), words: normalize(term).split(" ").length })),
);

export interface Intent {
  category: CategoryId;
  weight: number;
  terms: string[];
}

/** Infer which purposes a query is about. Multi-word phrases outweigh single words and consume them. */
export function inferIntents(query: string): Intent[] {
  let remaining = ` ${normalize(query)} `;
  if (!remaining.trim()) return [];
  const found = new Map<CategoryId, Intent>();
  const sorted = [...NORMALIZED_TERMS].sort((a, b) => b.words - a.words || b.term.length - a.term.length);
  const consumed: string[] = [];
  for (const { cat, term, words } of sorted) {
    const needle = ` ${term} `;
    const inRemaining = remaining.includes(needle);
    const alreadyConsumed = consumed.includes(term);
    if (!inRemaining && !alreadyConsumed) continue;
    const intent = found.get(cat) ?? { category: cat, weight: 0, terms: [] };
    intent.weight += words > 1 ? 3 : 1;
    if (!intent.terms.includes(term)) intent.terms.push(term);
    found.set(cat, intent);
    if (words > 1 && inRemaining) {
      remaining = remaining.split(needle).join(" ");
      consumed.push(term);
    }
  }
  // Specific needs beat generic ones: "oil" + "food" is oily, not general.
  return [...found.values()].sort((a, b) => b.weight - a.weight);
}

const FIT_SCORE: Record<Fit, number> = { best: 3, good: 2, caution: 0.6 };

export interface MatchResult {
  alternative: Alternative;
  fit: Fit;
  category: CategoryId;
  score: number;
}

export interface MatchOutcome {
  intents: Intent[];
  results: MatchResult[];
  explanation: string;
}

export function match(query: string, filter?: CategoryId): MatchOutcome {
  let intents = inferIntents(query);
  if (filter) {
    const existing = intents.find((i) => i.category === filter);
    intents = [{ category: filter, weight: (existing?.weight ?? 0) + 10, terms: existing?.terms ?? [] }];
  }
  const qWords = normalize(query).split(" ").filter((w) => w.length > 2);

  const results: MatchResult[] = [];
  for (const alt of ALTERNATIVES) {
    let best: { cat: CategoryId; fit: Fit; s: number } | undefined;
    let total = 0;
    for (const intent of intents) {
      const fit = alt.fits[intent.category];
      if (!fit) continue;
      const s = FIT_SCORE[fit] * intent.weight;
      total += s;
      if (!best || s > best.s) best = { cat: intent.category, fit, s };
    }
    const kw = alt.keywords.map(normalize);
    const keywordHits = qWords.filter((w) => kw.some((k) => k === w || k.split(" ").includes(w))).length;
    if (!best && keywordHits === 0) continue;
    if (!best) {
      const firstEntry = Object.entries(alt.fits)[0];
      if (!firstEntry || filter) continue;
      best = { cat: firstEntry[0] as CategoryId, fit: firstEntry[1], s: 0 };
    }
    results.push({ alternative: alt, fit: best.fit, category: best.cat, score: total + keywordHits * 0.8 });
  }
  results.sort((a, b) => FIT_RANK[a.fit] - FIT_RANK[b.fit] || b.score - a.score);
  // Cautions should never crowd out good options: keep them but push to the end.
  return { intents, results, explanation: explain(query, intents) };
}

const FIT_RANK: Record<Fit, number> = { best: 0, good: 1, caution: 2 };

function explain(query: string, intents: Intent[]): string {
  if (intents.length === 0) return "";
  const top = intents.slice(0, 2).map((i) => CATEGORIES.find((c) => c.id === i.category)).filter((c) => c !== undefined);
  const first = top[0];
  if (!first) return "";
  const q = query.trim();
  const lead = q ? `“${q}” reads as ${top.map((c) => c.label.toLowerCase()).join(" and ")}.` : `Showing ${first.label.toLowerCase()}.`;
  return `${lead} That calls for ${first.need}, so options are ranked by how well they handle that job.`;
}

export function caveatsFor(intents: Intent[]): string[] {
  const cats = new Set(intents.map((i) => i.category));
  const notes: string[] = [];
  if (cats.has("oily")) notes.push("Jute, cotton and unlined paper absorb oil and are not leakproof — keep loose oily food out of them.");
  if (cats.has("liquid")) notes.push("Paper, jute and cotton are not liquid-proof. Look for a gasket or screw seal.");
  if (cats.has("wet")) notes.push("“Compostable” doesn’t mean it breaks down everywhere. Industrial-compostable bags need a facility; home-compostable ones need an active heap. Check local rules.");
  if (cats.has("dry")) notes.push("Keep recyclables clean and dry — one greasy item can contaminate a whole batch.");
  if (cats.has("produce")) notes.push("Breathable bags keep produce fresher; wash them after carrying wet or muddy items.");
  return notes;
}
