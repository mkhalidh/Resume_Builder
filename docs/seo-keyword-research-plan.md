# SEO Keyword Research Plan (Ahrefs Standard — 20 credits / 1500 exports)

## Overview — what we're doing and why

**Context:** This site (`resume-builder-mkhalidh.vercel.app`) is a **resume-building tool**. It runs on a shared Vercel subdomain, not a root domain — that affects which "mode" to use when entering it into Ahrefs (details in the table below), regardless of plan tier.

**Why the competitor list changed:** Indeed is a job board — different category, orders of magnitude bigger, and its content mix has nothing to do with resume-building. Comparing against it in Content Gap would return mostly noise. The real competitors are other **resume-builder tools** that also publish resume-advice content, since that's the exact shape of site we are.

**Why Content Gap is the primary tool:** A prior audit (2026-09-02 session) already found two clusters:
- **Product/tool cluster** ("free ats resume builder" etc.) — owned by Zety, Novoresume, Resume.com, MyPerfectResume, Teal, ResumeGenius, Kickresume, Enhancv. Not winnable with content alone right now — not spending credits chasing this.
- **Content/informational cluster** ("responsible for synonym" etc.) — much lower competition. One existing post already ranks ~position 31 without even targeting this cluster directly. This is the real opportunity.

Content Gap shows the exact keywords that competitor resume-builder tools rank for that we don't — turning "informational content is the opportunity" into a concrete keyword list backed by real ranking data.

**End goal:** CSV exports → handed to Claude → Claude clusters the keywords and proposes a content structure (post titles, target keyword, subheadings, word count) before any writing starts.

---

## Competitors to use (resume-builder tools, not job boards)

| Domain | Why it's a real competitor |
|---|---|
| `zety.com` | Resume builder + large advice blog |
| `novoresume.com` | Resume builder + advice blog |
| `resumegenius.com` | Resume builder + advice blog |
| `kickresume.com` | Resume builder + advice blog |
| `enhancv.com` | Resume builder + advice blog |

Drop `indeed.com` (job board, wrong category) and don't add it back.

---

## Domain vs. subdomain mode — read this before touching Ahrefs

Every Ahrefs Site Explorer search box has a **mode dropdown** immediately to the left of (or attached to) the search field. The options are typically: `Domain`, `*.domain/*` (subdomains), `domain/*` (prefix), `Exact URL`. Picking the wrong one silently gives you wrong data — this is exactly what broke Site Explorer for our own site before.

| What you're entering | Mode to select | Why |
|---|---|---|
| **Our own site**: `resume-builder-mkhalidh.vercel.app` | **`domain/*`** (prefix mode) | Treats the full string you typed as the root and includes every page under it. **Do not use plain `Domain` mode** — since our real top-level domain is `vercel.app`, root `Domain` mode would pull in every other unrelated project hosted on `*.vercel.app`, not just ours. |
| **Competitors**: `zety.com`, `novoresume.com`, `resumegenius.com`, `kickresume.com`, `enhancv.com` | **`Domain`** (default) | These are real root domains they own outright, so `Domain` mode correctly covers `www.` + all their subdomains + all paths — the normal, standard choice. |

If our own subdomain still returns empty/near-empty data even in `domain/*` mode, that's expected (low authority, new site) — don't fight it, proceed with the competitor-only data, which is the primary signal anyway.

---

## Credit budget (20 credits total)

Ahrefs' exact metering varies, but as a rule: **generating a new report costs credits; re-sorting, filtering, or exporting an already-open report doesn't.** So each of the following counts as roughly one spend:
- 1 Content Gap run (step 1) — even though it has 5 competitors in it, it's one report
- 1 credit per competitor Top Pages lookup (step 2) — 2 competitors = 2 credits
- 1 credit per Keywords Explorer seed batch (step 3) — 2 batches = 2 credits

That's ~5 credits for the whole plan below, leaving plenty of buffer. Steps 1-2 carry the most signal; do those even if you stop early.

---

## Steps

### Step 1 — Content Gap (do this first)

**Where:** Ahrefs top nav → **Site Explorer** → left sidebar, under the "Organic search" group → **Content Gap**.

1. Top input box (labeled something like "Show keywords that the below targets rank for"): enter `resume-builder-mkhalidh.vercel.app`, mode = **`domain/*`** (see table above).
2. Below it, 5 separate competitor input rows — add:
   ```
   zety.com
   novoresume.com
   resumegenius.com
   kickresume.com
   enhancv.com
   ```
   Each defaults to `Domain` mode — leave it as-is.
3. There's usually a toggle/dropdown for **"...that at least [1] of the targets rank for"** — leave at the default (1), so we get keywords from any of the 5, not only ones all 5 share.
4. Click the main search/compare button (usually just labeled "Content Gap" or a search icon) to run the report.
5. Once results load, above the table there's a **filter row** — set **KD: 0–30** if the filter is available (narrows straight to near-term-winnable terms); otherwise skip and just sort by the Volume column header (click it to sort descending).
6. Top-right of the results table: **Export** button (usually a down-arrow icon) → choose **CSV**.

### Step 2 — Competitor Top Pages (2 credits)

For **zety.com** and **resumegenius.com** (two of the most content-heavy, directly comparable sites):

**Where:** Ahrefs → **Site Explorer** → type the domain, mode = `Domain` → left sidebar, under "Pages" group → **Top Pages**.

1. Sort by the **Organic Traffic** column (click header, descending).
2. This shows which exact URLs/topics bring each competitor the most traffic — useful for seeing what content *format* works (long guide vs. short definition vs. list post), not just which keywords exist.
3. Export → **CSV** (top 50-100 rows is enough, no need for the full list).

### Step 3 — Keywords Explorer for long-tail gaps (2 credits)

Content Gap only shows keywords *someone already ranks for*. This step catches newer/smaller long-tail terms nobody's targeting well yet.

**Where:** Ahrefs top nav → **Keywords Explorer**. Country dropdown: **United States**.

Run these two seed batches (paste as a list, one keyword per line, in the search box):

```
Batch A:
responsible for synonym
action verb for responsible
resume action verbs
resume power words
resume synonyms

Batch B:
resume summary examples
how to write a resume summary
resume bullet points examples
quantify achievements resume
```

For each batch, open the **Questions** tab (left sidebar within Keywords Explorer results) — question-format keywords are low-competition and map well to FAQ-style sections. Export → **CSV**.

### Step 4 — What to look at in every export
- **Volume** column — ignore rows at 0
- **KD (Keyword Difficulty)** column — under ~20 = near-term target, 20-40 = stretch goal, 40+ = skip (same pattern that ruled out the product cluster)
- **CPC** — not decisive, just context

### Step 5 — Optional, only if credits remain
One more Keywords Explorer search for `free ats resume builder, ats friendly resume template` just to double-confirm the product cluster is still not worth pursuing. Skip if credits are tight — we already have this answer from the prior GSC audit.

### Step 6 — Hand off
Send whatever CSVs you completed back in the Resume_Builder Claude session. The Content Gap export (Step 1) matters most; the rest are supplementary. Note which step/domain each file came from if the filename isn't obvious.

---

## What happens after handoff (for context, not your task)
Claude will:
1. Merge and dedupe all CSVs, cross-referencing Content Gap results against the Keywords Explorer expansion
2. Group keywords into content clusters by topic/intent
3. Propose one blog post per cluster: title, primary target keyword, subheadings, rough word count — sized to out-depth competitors (current posts are 350-450 words; the Top Pages exports from Step 2 will show how long/deep the competition actually is)
4. Flag anything that should be a dedicated page vs. folded into an existing post

That structure gets reviewed before any content is written.
