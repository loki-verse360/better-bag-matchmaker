import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ArrowDown, Droplets, ShoppingBasket, Shirt, Soup, Trash2, Recycle, Carrot, RefreshCcw, ShieldCheck, MapPin, Scale } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Finder } from "@/components/rebag/Finder";
import { LogoMark } from "@/components/rebag/Logo";
import { CATEGORIES, type CategoryId } from "@/data/alternatives";

const searchSchema = z.object({
  q: z.string().optional().catch(undefined),
  cat: z.string().optional().catch(undefined),
});

const TITLE = "ReBag — Better Bags, Better Planet";
const DESC = "Find reusable or compostable alternatives to single-use plastic bags matched to the exact job: oily food, soups, produce, clothes, wet and dry waste.";

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ICONS: Record<CategoryId, typeof Soup> = {
  oily: Soup, liquid: Droplets, produce: Carrot, clothes: Shirt, wet: Trash2, dry: Recycle, shopping: ShoppingBasket,
};

const RULES = [
  { icon: Droplets, title: "Match the seal to the mess", text: "Oily or liquid? You need a non-absorbent vessel with a gasket or screw lid. Fabric and paper are for dry loads only." },
  { icon: RefreshCcw, title: "Reuse beats material", text: "A cotton tote needs many uses to outperform a thin bag. The greenest option is usually the one you already own, used often." },
  { icon: Scale, title: "Size it to the load", text: "Heavy, dry goods want stiff jute or a crate; delicate produce wants breathable mesh. Overloading tears bags and wastes them." },
  { icon: ShieldCheck, title: "Check food-contact claims", text: "For silicone and plastics, look for food-grade certification and clean thoroughly — especially after oily food." },
  { icon: MapPin, title: "Know your local bin rules", text: "Compostable liners only help where your collection or facility accepts them. Rules vary street to street." },
  { icon: Recycle, title: "Plan the end of life", text: "Choose items you can repair, wash and eventually recycle or compost — sourcing and end-of-life matter as much as the label." },
];

const FAQ = [
  { q: "Is a jute or cotton bag always the most sustainable choice?", a: "No. Natural fibres take significant land, water and energy to produce, so they only pay off after many reuses. They also absorb oil and liquids, so they're the wrong tool for curries or soups. Pick by purpose, then reuse as long as possible." },
  { q: "What's the difference between home and industrial compostable?", a: "Industrial-compostable bags (e.g. EN 13432 / ASTM D6400) need the high, controlled temperatures of a commercial facility. Home-compostable bags (e.g. 'OK compost HOME') can break down in a well-managed garden heap, but slowly. Neither reliably breaks down in landfill, soil litter or the ocean." },
  { q: "Are “biodegradable” bags the same as compostable?", a: "Not necessarily. “Biodegradable” has no fixed timeframe or conditions and is often used loosely. Look for a recognised compostability certification and check your local waste rules." },
  { q: "How do I carry takeaway curry without a plastic bag?", a: "Bring a gasketed stainless-steel container or tiffin and ask the restaurant to fill it. Sealed food-grade silicone pouches also work for oily items. Avoid unlined paper or cloth for loose oily food." },
  { q: "Can I use newspaper to line my kitchen waste bin?", a: "Often yes, for small amounts of damp scraps — it absorbs moisture and composts. It soaks through with very wet waste, so empty frequently, and check whether your council accepts paper in food-waste bins." },
  { q: "Does ReBag use a live AI service?", a: "No. ReBag runs entirely in your browser using a curated knowledge base and smart keyword matching that understands synonyms and phrases. No account, no API key, and nothing you type leaves the page." },
];

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const category = CATEGORIES.some((c) => c.id === search.cat) ? (search.cat as CategoryId) : undefined;
  const update = ({ q, cat }: { q: string; cat: CategoryId | undefined }) => {
    navigate({
      to: ".",
      search: { ...(q ? { q } : {}), ...(cat ? { cat } : {}) },
      replace: true,
      resetScroll: false,
    });
  };
  const jump = (cat: CategoryId) => {
    update({ q: "", cat });
    document.getElementById("finder")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50">
            <LogoMark />
            <span className="truncate font-display text-xl font-semibold text-secondary">ReBag</span>
          </a>
          <nav aria-label="Main" className="flex items-center gap-1 text-sm font-medium">
            {[["#finder", "Finder"], ["#categories", "Categories"], ["#how-to-choose", "How to choose"], ["#faq", "FAQ"]].map(([href, label]) => (
              <a key={href} href={href} className="hidden rounded-lg px-3 py-2 text-muted-foreground hover:text-secondary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50 md:inline-block">
                {label}
              </a>
            ))}
            <a href="#finder" className="rounded-full bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50 md:ml-2">
              Find a bag
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-leaf-soft px-3 py-1 text-sm font-medium text-accent-foreground">
                <span className="h-2 w-2 rounded-full bg-leaf" /> Better Bags, Better Planet
              </p>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-secondary sm:text-6xl">
                Find a better bag for <span className="text-primary">every purpose.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                A jute bag is great for potatoes and useless for curry. ReBag matches real-world, reusable or compostable alternatives to the job you actually have — with honest notes on what works, what doesn’t, and how to care for it.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#finder" className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 font-semibold text-secondary-foreground shadow-soft hover:bg-navy-deep focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50">
                  Find my alternative <ArrowDown className="h-4 w-4" />
                </a>
                <span className="text-sm text-muted-foreground">No sign-up. Works instantly.</span>
              </div>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-lift">
                <img
                  src="https://images.unsplash.com/photo-1584473457406-6240486418e9?auto=format&fit=crop&w=1000&q=75"
                  alt="Reusable cotton mesh bag full of fresh vegetables"
                  fetchPriority="high"
                  className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
                />
              </div>
              <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-border bg-card/95 p-4 shadow-soft backdrop-blur-sm sm:left-auto sm:right-6 sm:max-w-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">Rule of thumb</p>
                <p className="mt-1 text-sm text-foreground">Wet or oily? Seal it. Dry and heavy? Jute or a crate. Delicate? Let it breathe.</p>
              </div>
            </div>
          </div>
        </section>

        <Finder query={search.q ?? ""} category={category} onChange={update} />

        <section id="categories" className="scroll-mt-20 bg-secondary py-16 text-secondary-foreground sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-bright">Featured purposes</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-4xl">Browse by the job at hand</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORIES.map((c) => {
                const Icon = ICONS[c.id];
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => jump(c.id)}
                    className="group rounded-3xl border border-secondary-foreground/10 bg-navy-deep/50 p-6 text-left transition-colors hover:border-primary-bright/60 hover:bg-navy-deep focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary-bright"
                  >
                    <Icon className="h-7 w-7 text-primary-bright" />
                    <p className="mt-4 font-display text-xl font-semibold">{c.label}</p>
                    <p className="mt-1 text-sm opacity-70">{c.short}</p>
                    <p className="mt-4 text-sm font-medium text-primary-bright">See options →</p>
                  </button>
                );
              })}
              <div className="rounded-3xl bg-primary p-6 text-primary-foreground">
                <p className="font-display text-xl font-semibold">Tip</p>
                <p className="mt-2 text-sm leading-relaxed">Keep a foldable bag and a small steel box by the door. Most single-use bags come from unplanned trips.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="how-to-choose" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">How to choose</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-secondary sm:text-4xl">Six practical rules</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {RULES.map((r, i) => (
                <div key={r.title} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent"><r.icon className="h-5 w-5 text-accent-foreground" /></span>
                    <span className="font-display text-3xl font-semibold text-border">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-secondary">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex gap-3 rounded-3xl border border-caution/40 bg-caution-soft p-5 text-sm leading-relaxed text-caution-foreground">
              <Trash2 className="mt-0.5 h-5 w-5 shrink-0" />
              <p><strong>About “compostable”:</strong> it does not mean a bag will break down in every environment. Many need industrial composting, and few break down in landfill or the sea. Always check your local waste rules.</p>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 border-t border-border bg-muted/50 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">FAQ</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-secondary sm:text-4xl">Honest answers</h2>
              <p className="mt-3 text-muted-foreground">No material is universally sustainable. Reuse frequency, cleaning, sourcing and end-of-life all matter.</p>
            </div>
            <Accordion type="single" collapsible className="rounded-3xl border border-border bg-card px-6 shadow-soft">
              {FAQ.map((f, i) => (
                <AccordionItem key={f.q} value={`f${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold text-secondary">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <footer className="bg-navy-deep py-12 text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="flex items-start gap-3">
            <LogoMark className="h-10 w-10 shrink-0" />
            <div>
              <p className="font-display text-xl font-semibold">ReBag</p>
              <p className="text-sm opacity-70">Better Bags, Better Planet</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed opacity-75">
            ReBag is an educational resource, not an authority. Suggestions are general guidance from a curated list and may not suit every situation. Product claims, certifications and local waste rules vary — check labels and your local council or waste authority before relying on any option. Photos are illustrative of each type of item, not endorsements of specific brands.
          </p>
        </div>
      </footer>
    </div>
  );
}
