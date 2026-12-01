# YojanaSathi — Smart Govt Scheme Eligibility Finder

**YojanaSathi** helps citizens of Gujarat find the government schemes they can
actually claim. Answer 5 steps of simple questions and the app shows which
schemes you are **Likely Eligible** for, which need a **Document Check**, and
which you are **Not Eligible** for — with the reason why.

- **30 schemes** — Central + Gujarat Government only, in 5 groups: Students,
  Farmers, Women & Girls, Health & Housing, Business / Jobs / Old Age.
- **Bilingual** — English + Gujarati (EN / ગુજરાતી toggle in the header).
- **Rule engine, not AI** — every scheme has explicit rules in
  `data/schemes.json`; `lib/eligibility.js` checks your answers against them.
- **Honest promise** — "Likely eligible, with proof and source — final approval
  is by the govt office." Never "Guaranteed" or "100% eligible".
- **No accounts, no payments, no database needed to run.**

## How to run

```bash
npm install
npm run dev      # open http://localhost:3000
npm run build    # production build (must pass)
npm start        # run the production build
```

Node 18.17+ required. No environment variables are needed to run Phase 1.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework preset: **Next.js**. No build settings to change, no env vars
   needed for Phase 1.
4. Deploy. Every push to the main branch redeploys automatically.

## Folder structure

```
app/                  Next.js App Router pages
  page.jsx            Home — hero, categories, popular, how it works, FAQ
  check/page.jsx      5-step eligibility checker
  results/page.jsx    Results — Likely / Check Documents / Not Eligible
  schemes/page.jsx    All schemes — search + category + Central/Gujarat filter
  schemes/[id]/page.jsx  Scheme detail
  saved/page.jsx      Saved schemes (localStorage)
  how-it-works/page.jsx
  about/page.jsx
  not-found.jsx       404 page
  layout.jsx          Fonts (Fraunces / Inter / Noto Sans Gujarati), header, footer
  globals.css         Tailwind + design tokens
components/           Header, Footer, SchemeCard, CategoryCard, badges,
                      SaveButton, DocumentChecklist, OfficialSourceBox,
                      DisclaimerStrip, ProgressSteps, OptionCard,
                      FaqAccordion, EmptyState, SearchBar, FilterChips
context/              LanguageContext — EN/GU toggle, persisted in localStorage
lib/
  i18n.js             Full EN/GU dictionary + document names + categories
  eligibility.js      Real rule engine — checkScheme / checkAllSchemes
  schemes.js          getAllSchemes / getSchemeById / searchSchemes …
  saved.js            localStorage helpers for Saved
  prisma.js           PrismaClient singleton (Phase 2, server only)
data/
  schemes.json        All 30 schemes — the source of truth (Phase 1)
prisma/
  schema.prisma       Phase 2 models: Scheme + SchemeRule
  seed.js             Seeds Supabase from data/schemes.json (upsert by id)
```

## The rule engine

Each scheme in `data/schemes.json` has a `rules` array. A rule checks one
answer field:

```json
{ "field": "incomeMax", "operator": "lte", "value": 600000,
  "reasonEn": "…", "reasonGu": "…" }
```

Operators: `equals`, `in`, `lte`, `gte`, `lt`, `gt`, `includes`, plus nested
`allOf` / `anyOf`.

- A rule that **fails** → the scheme is **Not Eligible**, and the rule's
  reason is shown.
- An answer the user **does not know** (income "I do not know", missing
  answer) → **Check Documents**.
- A scheme flagged `requiresVerification` → **Check Documents**, with a note
  on what to verify on the official portal.
- Everything else that passes → **Likely Eligible**, with a "why you matched"
  line.

**Trap test (built in):** a 19-year-old who finished Class 12 must **not**
get Namo Lakshmi — it is only for girls studying in Classes 9–12. The
checker asks for the current class, and the Namo Lakshmi rule requires
`currentClass` in `class9 / class10 / class11 / class12`.

## Data accuracy

Amounts come from the verified starter list, with corrections applied on
2026-11-06 (see `data/schemes.json`, `lastVerified` field):

- PMAY-Gramin: ₹1,20,000 plains / ₹1,30,000 hilly + ₹12,000 toilet
  (₹2.67 lakh belongs to PMAY-Urban 2.0 — not used here).
- Vahli Dikri total ₹1,10,000; Kisan Sahay tiered ₹20,000/₹25,000 per ha;
  PMMVY ₹5,000 first child / ₹6,000 second girl child; IGNOAPS ₹1,000/mo
  (60–79) / ₹1,250/mo (80+); Mukhyamantri Amrutum ₹5 lakh, now ₹10 lakh
  under PMJAY-MA; JSY Gujarat ₹700 rural / ₹600 urban.
- Scheme #30 is **PMSBY** (₹2 lakh accident cover, ₹20/yr). Jan Aushadhi
  was cut — it is a shop discount, not an eligibility scheme.

9 schemes carry `lastVerified: "2026-11-06"`. The rest are marked
"Not verified yet — check the official portal" in the UI. Always confirm the
amount on the official portal before applying.

## Phase 2 — Supabase + Prisma

Phase 1 reads `data/schemes.json` directly and needs **no database**.
Phase 2 moves the same data into Supabase (PostgreSQL) via Prisma:

1. Create a project at [supabase.com](https://supabase.com) and copy the
   connection strings from **Project Settings → Database**.
2. Copy `.env.example` to `.env.local` and fill in the real values:
   - `DATABASE_URL` — pooled connection (port **6543**, `?pgbouncer=true`)
   - `DIRECT_URL` — direct connection (port **5432**, used for migrations)
3. Run the migration and seed:

```bash
npx prisma migrate dev --name init
node prisma/seed.js
```

4. `lib/prisma.js` already exports a shared PrismaClient singleton for use
   in API routes / server code. **Do not** use `@supabase/supabase-js` or
   client-side Supabase queries — Prisma Client only, server-side.

To switch the app to the database, replace the `data/schemes.json` import in
`lib/schemes.js` with Prisma queries that return the same shape (including
`rules` from the `SchemeRule` table). The pages and the rule engine do not
need to change.

## Design - Civic Modern

The visual system uses a warm limestone canvas (`#F5F2EB`), soft white surfaces,
ink navy (`#1C2B38`), and slate blue (`#24576B`) for primary actions. Terracotta
(`#C96B3B`) is a restrained accent; green, navy, and brick remain reserved for
eligibility and status cues. Layouts use editorial type, clear hierarchy,
quiet borders, and focused motion rather than decorative gradients or generic
landing-page effects. Fraunces headings, Inter body, Noto Sans Gujarati for
Gujarati text. Responsive from 360px upward, with 48px tap targets and a
minimum 14px text size.