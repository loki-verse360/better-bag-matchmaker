import { useState } from "react";
import { Check, AlertTriangle, Sparkles } from "lucide-react";
import type { MatchResult } from "@/lib/matcher";
import type { Fit } from "@/data/alternatives";
import { cn } from "@/lib/utils";

const FIT_LABEL: Record<Fit, string> = { best: "Best fit", good: "Good option", caution: "Use with caution" };
const FIT_STYLE: Record<Fit, string> = {
  best: "bg-primary text-primary-foreground",
  good: "bg-accent text-accent-foreground",
  caution: "bg-caution-soft text-caution-foreground ring-1 ring-caution/40",
};

export function ResultCard({ result, rank }: { result: MatchResult; rank: number }) {
  const { alternative: a, fit } = result;
  const [broken, setBroken] = useState(false);
  const src = broken ? `https://picsum.photos/seed/${a.id}/800/600` : a.image;
  return (
    <article
      data-testid="result-card"
      className="group grid overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted sm:aspect-auto sm:h-full">
        <img
          src={src}
          alt={a.imageAlt}
          loading={rank < 2 ? "eager" : "lazy"}
          onError={() => setBroken(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn("inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold", FIT_STYLE[fit])}>
            {fit === "caution" ? <AlertTriangle className="h-3.5 w-3.5" /> : fit === "best" ? <Sparkles className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}
            {FIT_LABEL[fit]}
          </span>
          {rank === 0 && fit === "best" && <span className="text-xs font-medium text-muted-foreground">Top match</span>}
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold leading-tight text-secondary sm:text-2xl">{a.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Best for:</span> {a.bestFor}
          </p>
        </div>
        <div className="grid gap-3 text-sm leading-relaxed md:grid-cols-2">
          <div className="rounded-2xl bg-leaf-soft/60 p-4">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">Why it works</p>
            <p className="text-foreground">{a.why}</p>
          </div>
          <div className="rounded-2xl bg-muted p-4">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Limitations & care</p>
            <p className="text-foreground">{a.limits}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
