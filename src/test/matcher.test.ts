import { describe, expect, it } from "vitest";
import { match, inferIntents } from "@/lib/matcher";

const topIds = (q: string, n = 3) => match(q).results.slice(0, n).map((r) => r.alternative.id);

describe("matcher", () => {
  it("oil prefers steel and sealed silicone, not jute", () => {
    const top = topIds("oil");
    expect(top).toEqual(expect.arrayContaining(["steel-tiffin", "steel-container", "silicone-pouch"]));
    expect(match("oil").results.map((r) => r.alternative.id)).not.toContain("jute-bag");
  });
  it("wet waste prioritises caddy/liner then compostable liner", () => {
    const ids = topIds("wet waste", 4);
    expect(ids.slice(0, 2)).toEqual(expect.arrayContaining(["kitchen-caddy", "reusable-liner"]));
    expect(ids).toContain("compostable-liner");
  });
  it("vegetables prioritises produce bags", () => {
    expect(topIds("vegetables", 2)).toEqual(expect.arrayContaining(["mesh-produce", "cotton-produce"]));
    expect(match("vegetables").results.map((r) => r.alternative.id)).toContain("jute-bag");
  });
  it("liquid prioritises leakproof containers", () => {
    const top = topIds("liquid");
    for (const id of top) expect(["steel-flask", "reusable-bottle", "steel-container"]).toContain(id);
  });
  it("understands multi-word phrases", () => {
    expect(inferIntents("dry waste")[0]?.category).toBe("dry");
    expect(inferIntents("Oily food!")[0]?.category).toBe("oily");
  });
});
