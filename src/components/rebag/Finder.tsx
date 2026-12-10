import { useMemo, useRef } from "react";
import { Search, X, Lightbulb, Info, Leaf } from "lucide-react";
import { CATEGORIES, type CategoryId } from "@/data/alternatives";
import { caveatsFor, match } from "@/lib/matcher";
import { ResultCard } from "./ResultCard";
import { cn } from "@/lib/utils";

const SUGGESTIONS = ["oil", "curry takeaway", "soup", "vegetables", "groceries", "clothes", "wet waste", "dry waste", "compost", "packaging"];

interface Props {
  query: string;
  category: CategoryId | undefined;
  onChange: (next: { q: string; cat: CategoryId | undefined }) => void;
}

export function Finder({ query, category, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const outcome = useMemo(() => match(query, category), [query, category]);
  const active = query.trim() !== "" || category !== undefined;
  const caveats = caveatsFor(outcome.intents);

  const reset = () => {
    onChange({ q: "", cat: undefined });
    inputRef.current?.focus();
  };

  return (
    <section id="finder" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Bag finder</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-secondary sm:text-4xl">What do you need to carry or throw away?</h2>
          <p className="mt-3 text-muted-foreground">Type anything — a food, a job, a kind of waste. Results update as you type.</p>
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-card p-3 shadow-soft sm:p-4">
          <label htmlFor="bag-search" className="sr-only">Search for a purpose</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              ref={inputRef}
              id="bag-search"
              type="search"
              value={query}
              onChange={(e) => onChange({ q: e.target.value, cat: category })}
              placeholder="Try “oily curry”, “soup”, “vegetables” or “wet waste”…"
              autoComplete="off"
              className="h-14 w-full rounded-2xl border border-input bg-background pl-12 pr-28 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:border-ring"
            />
            {active && (
              <button
                type="button"
                onClick={reset}
                className="absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <X className="h-4 w-4" /> Clear
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by purpose">
            {CATEGORIES.map((c) => {
              const on = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onChange({ q: query, cat: on ? undefined : c.id })}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50",
                    on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary/50 hover:bg-accent",
                  )}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10" aria-live="polite">
          {!active ? (
            <EmptyState onPick={(q) => onChange({ q, cat: undefined })} />
          ) : outcome.results.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-card p-8 text-center">
              <p className="font-display text-xl font-semibold text-secondary">No close match for “{query}”</p>
              <p className="mt-2 text-muted-foreground">Try describing what it is or the job, for example:</p>
              <Suggestions onPick={(q) => onChange({ q, cat: undefined })} />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid gap-4 rounded-3xl bg-secondary p-6 text-secondary-foreground sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary-bright">
                    <Lightbulb className="h-4 w-4" /> Why these match
                  </p>
                  <p className="mt-2 leading-relaxed">{outcome.explanation}</p>
                  <p className="mt-3 text-sm opacity-75">
                    {outcome.results.length} option{outcome.results.length === 1 ? "" : "s"}, best fits first.
                  </p>
                </div>
                {caveats.length > 0 && (
                  <ul className="space-y-2 text-sm leading-relaxed">
                    {caveats.map((c) => (
                      <li key={c} className="flex gap-2 rounded-2xl bg-navy-deep/60 p-3">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-bright" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="grid gap-5">
                {outcome.results.map((r, i) => (
                  <ResultCard key={r.alternative.id} result={r} rank={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Suggestions({ onPick }: { onPick: (q: string) => void }) {
  return (
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {SUGGESTIONS.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onPick(s)}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-primary hover:text-primary-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {s}
        </button>
      ))}
    </div>
  );
}

function EmptyState({ onPick }: { onPick: (q: string) => void }) {
  return (
    <div className="rounded-3xl border border-dashed border-primary/30 bg-accent/40 p-8 text-center sm:p-12">
      <Leaf className="mx-auto h-8 w-8 text-leaf" />
      <p className="mt-3 font-display text-2xl font-semibold text-secondary">Start with the job, not the material</p>
      <p className="mx-auto mt-2 max-w-lg text-muted-foreground">
        Tell us what you’re carrying or disposing of and we’ll match options that genuinely work for it. Popular searches:
      </p>
      <Suggestions onPick={onPick} />
    </div>
  );
}
