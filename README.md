# Better Bag Matchmaker

Build a polished, responsive AI-powered educational website called “ReBag — Better Bags, Better Planet” that helps people find existing reusable or compostable alternatives to single-use plastic bags for specific carrying and disposal purposes. The core experience must work immediately with a curated local dataset and smart keyword matching; do not require an API key or pretend an external AI service is connected. Make the matching feel intelligent: normalize search terms and synonyms, infer intent, rank suitable options, explain why each fits, and show caveats. Users can search words/phrases such as oil, oily food, curry, liquid, soup, groceries, vegetables, clothes, wet waste, dry waste, garbage, compost, and packaging. Include category chips/filters for oily food, liquids, produce/groceries, clothes, wet waste, dry waste, and general shopping. Show a clear search bar with helpful placeholder and instant results; empty state with suggestions; useful featured categories and educational tips.

Design: premium, friendly sustainability editorial aesthetic. Primary teal green (#0F766E / #0D9488) with deep dark navy blue (#102A43 / #0B1F3A), warm off-white background, restrained leaf-green accents. High contrast, clean typography, generous whitespace, rounded cards, subtle shadows, accessible focus states, responsive desktop/mobile. Header with simple leaf/bag mark and nav. Hero headline “Find a better bag for every purpose.” Subtext explains matching real-world alternatives to the job, not just generic eco claims. CTA scrolls to finder. Use teal/navy consistently.

CRITICAL IMAGE REQUIREMENT: beside EVERY alternative result/card show a genuine real-world, non-animated photographic image of that exact kind of bag/container in use or product photography. Use real photo assets (prefer reliable Unsplash image URLs or another stable photographic source) and appropriate object-fit cropping; absolutely no cartoons, illustrations, 3D renders, generated-looking graphics, animated images, or emoji as substitutes. Each alternative needs its own relevant photo: e.g. jute/cotton shopping bag, reusable leakproof food-grade container, stainless-steel tiffin, silicone reusable pouch, waxed cloth wrap, paper bag with suitable liner, washable produce mesh bag, cloth tote, reusable bin liner, compostable certified liner, paper yard-waste sack. If a photo URL is unavailable, use a photographic placeholder sourced from a stable image service, never an illustration. Ensure images visibly sit beside the alternative title/details on desktop and above/beside on mobile.

Build a useful curated alternatives knowledge base with multiple options per purpose, and be honest about suitability:
- Oily food: stainless-steel tiffin/food container (best for curry/oily meals; washable, leak-resistant when gasketed); reusable food-grade silicone pouch/container (check food-contact certification and seal); reusable rigid food-grade PP container as a durable option. Avoid recommending unlined paper or ordinary cloth for loose oily food. Explain that jute/cotton alone absorbs oil and is not leakproof.
- Liquids/soups: leakproof stainless-steel bottle/flask or food container with gasket; reusable food-grade silicone pouch with secure seal; durable reusable bottle. State paper/jute/cotton are not liquid-proof.
- Vegetables/produce: washable cotton or mesh produce bags; jute bag for heavier/drier produce; reusable sturdy tote/crate for bulk. Mention ventilation and washability.
- Clothes: durable cotton/jute tote, reusable drawstring cloth bag, recycled-fabric bag; note storage/carrying use.
- Wet waste: washable, leak-resistant reusable kitchen caddy/liner; certified compostable bags only where local composting facility accepts them; newspaper/paper liner for small damp scraps if appropriate, with caveat that it can soak through. Clearly distinguish home compostable/industrial compostable and advise checking local rules.
- Dry waste: reusable bin liner/container, paper sacks for clean dry recyclables, reusable cloth/jute carry bag for transport. Keep dry recyclables clean and dry.
- General shopping: jute, cotton, recycled PET/fabric reusable tote, sturdy reusable basket.
Each result should show: photo, alternative name, best for, why it works, limitations/care, and a suitability label such as “Best fit”, “Good option”, or “Use with caution”. Include a short note that “compostable” does not mean it will break down in every environment and users should check local waste rules. Never claim a material is universally sustainable; mention reuse frequency, cleaning, sourcing and end-of-life matter.

AI matching behavior: a search for “oil” should return stainless steel food containers/tiffins and sealed silicone options first, not jute. “wet waste” should prioritize washable caddy/liner and certified compostable liner with caveats. “vegetables” should prioritize washable mesh/cotton produce bags and jute for heavier produce. “liquid” should prioritize leakproof containers. Support synonyms and multi-word phrases. Display a concise “Why these match” explanation based on the entered query. Include clickable category filters and clear/reset search. Make results update instantly.

Add a “How to choose” section with practical rules, an FAQ section, and a footer with a non-authoritative educational disclaimer. No login, checkout, or fake claims. Make the site feel complete and production-quality with functional interactions, not just a static mockup. Use TypeScript, Tailwind and shadcn/ui conventions.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://better-bag-matchmaker.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3c7d9443-7a9b-445c-b696-5b25dad3eb23).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
