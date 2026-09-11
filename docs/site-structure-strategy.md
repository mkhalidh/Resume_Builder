# Site Structure Strategy — Competitor Study + Proposal

**Competitor studied:** Enhancv.com (zety.com blocked automated browsing with bot protection — `net::ERR_HTTP2_PROTOCOL_ERROR` on every request, couldn't get past that). Enhancv is actually a better structural reference anyway: it's a focused resume/career tool like us, not a sprawling content-mill with a dozen unrelated verticals like Zety has become.

This is a proposal, not a done deal — nothing below is implemented yet. Approve/reject each section independently.

---

## What Enhancv actually does (findings)

### 1. Header/Navbar
Sticky white header. Logo left → 4 nav items (`Resume ▾`, `Tools ▾`, `Organizations ▾`, `Pricing`) → `Sign In` (outline) + `Get Started` (solid green) right.

Footer reveals the full mega-menu taxonomy behind those dropdowns:
- **Tools & Features** (12 items): Create Resume, AI Resume Builder, ATS Resume Checker, One-click Resume Tailor, Resume Translation, Interview Help, Job Application Tracker, Cover Letter Generator, Objective Generator, Summary Generator, AI Job Board, Resume Feedback, LinkedIn Resume Builder, Chrome Extension
- **Resume**: Resume Examples, Resume Templates, Resume Skills
- **Cover Letters**: Cover Letter Examples, Cover Letter Templates, Cover Letter Format
- **Resources**: Original Studies & Research, Help Desk, Blog, Resume Help (tag), Cover Letter Help (tag), ATS Resource Hub
- **Compare Enhancv**: dedicated `enhancv-vs-<competitor>` pages for Zety, Canva, Resume.io, Teal, Novoresume, ResumeGenius, Kickresume — a direct SEO/conversion play, capturing "X vs Y" comparison searches

### 2. Blog/article pages
Structure, top to bottom:
1. Breadcrumb (`Home > Blog > Category > Article Title`)
2. Category eyebrow label (small caps, e.g. "COVER LETTER HELP")
3. H1 + one-line subtitle/hook (not filler — e.g. *"Formatting a cover letter is like plating a dish—presentation makes them want to dig in."*)
4. Two CTAs directly under the subtitle: primary tool CTA (e.g. "Generate a Cover Letter") + a secondary "Add as a preferred source" button linking to Google's source-preference page — an AI-search-visibility tactic worth noting but not urgent
5. Byline row: author photo + name + credential (e.g. "CPRW" — Certified Professional Resume Writer) + separate reviewer credit + published/updated dates + read time. This is a trust/E-E-A-T signal block
6. Clickable "In This Guide" table of contents jumping to every H2 anchor
7. Body: H2 → H3 → H4 hierarchy, with dozens of **hyper-specific inline links** to other single-topic pages (e.g. "cover letter fonts," "cover letter margins," "cover letter spacing guide" — each its own tiny dedicated page, not a shared FAQ blob)
8. Embedded tool widgets mid-article (an actual resume-upload box, a copyable cover-letter template block with "Edit & Download PDF" going straight into the builder)
9. "PRO TIP" callout boxes
10. FAQ section near the end
11. "Key takeaways" summary before the end

### 3. Resume Examples pages (their "tool page" equivalent)
`/resume-examples/business-analyst/` is a hybrid: a live example/template preview at the top (with "Edit & Download PDF" straight into the builder) + tabs (`All Examples / By Experience / By Role`) + ~30 clickable role-variant chips (Senior BA, Junior BA, Agile BA, SAP BA, etc.) all on the same URL, **then** a full written guide below with its own TOC (format, experience section, skills, education, summary, key takeaways). One URL doing double duty as both a programmatic example gallery and a pillar content page.

### 4. Visual/brand signals (screenshots attached)
Clean white background, near-black headline text, a single violet/indigo accent (`#6C5CE7`-ish) for emphasis words and primary buttons on marketing pages, mint-green as the "Get Started"/action color, soft pastel gradient behind the hero product mockup. Hero visual is an actual screenshot of the product UI (not a stock illustration) — sells the tool, not a concept.

---

## What we should NOT copy

- **The `Tools` mega-menu with 12 items** — we have one tool (the builder), not twelve. A dropdown with mostly-empty categories reads as fake, not aspirational.
- **`Organizations` nav item** — that's a B2B/enterprise offering, out of scope.
- **`Compare us vs X` pages** — legitimate tactic, but needs an established brand to not look presumptuous comparing ourselves to Zety/Enhancv while at 3 blog posts. Revisit after the content hubs are live.
- **Full "By Experience / By Role" tab system on every example page** — good pattern, but only worth building once the Resume Examples hub actually has enough role pages to populate tabs meaningfully.

## What we should adopt now, scaled down

### Proposed navbar (replaces current flat 6-link nav)
Current: `Home · Templates · How it works · Examples · Articles · About` (all flat, no dropdown, `#features`/`#examples` are same-page anchors mixed in with real routes — that's a minor inconsistency worth cleaning up too).

Proposed:
```
Logo  |  Templates   Blog ▾   About  |  [Create Resume →]
```
- `Blog ▾` becomes a real dropdown once hubs exist: shows 3-4 hub names (e.g. "Resume Summary," "Resume Skills," "CV vs Resume") each linking to that hub's pillar post, plus a "View all articles" link at the bottom. This is the scaled-down version of Enhancv's `Resume ▾` menu — same idea (surface content categories in nav), sized to what we actually have.
- Drop `How it works` and `Examples` as separate nav items — fold them into the homepage itself (they're anchors, not real pages) so the nav only lists real, distinct destinations. Reduces clutter, matches how Enhancv's nav only lists things with real depth behind them.
- Keep `Create Resume` as the sole, unmistakable primary CTA (matches Enhancv's single green `Get Started`) — good, no change needed there.
- `v/Beta`, GitHub, "About developer" links: currently in the primary nav bar. Recommend moving these to the footer — they read as a hobby-project signal in the header, which undercuts the trust/E-E-A-T positioning the content strategy depends on (Enhancv leads with reviews/stats/credentials, not build metadata). Footer is the right place for them, not gone entirely.

### Proposed blog article template upgrade
Current posts (per earlier read of `posts.js`) are short (350-450 words), no byline, no TOC, no structured internal-link density. Adopt, in priority order:
1. **Breadcrumb** (`Home > Blog > [Post]`) — cheap, helps both users and Google understand site hierarchy
2. **Table of contents** for any post with 3+ H2s — jump links to anchors
3. **Dense contextual internal linking** — every new spoke post should link to 3-5 sibling posts/pillar inline (not a generic "related posts" block at the bottom only) — this is the single biggest structural gap vs. Enhancv and the cheapest to fix
4. **A real byline** — doesn't need fake credentials, but "Written by [name]" + a publish/updated date builds the same trust signal at our scale
5. Skip for now: embedded tool widgets mid-article, "PRO TIP" boxes, dual CTA with Google source-preference button — nice-to-haves, not structural

### Proposed Resume Examples hub page (ties to hub #8 in `keyword-hubs-content-plan.md`)
Don't build the full tabbed 30-role system yet. Start with: one index page (`/blog/resume-examples` or similar) listing role links as they get written, each role a normal spoke post. Revisit the tabbed/programmatic version once there are 8-10 role pages to justify it.

---

## Approval checklist

Confirm which of these to actually build (can approve partially):

- [ ] Navbar restructure (`Blog ▾` dropdown, drop anchor-links from nav, move dev/beta links to footer)
- [ ] Blog article template upgrade (breadcrumb + TOC + byline) — applies to new posts, optionally retrofit the 3 existing ones
- [ ] Dense internal linking as a standing rule for all new content (no code change, just a writing rule — cheapest item here, recommend approving regardless of the rest)
- [ ] Resume Examples index page — hold until hub #3 (Resume Skills) content is done, per the phased plan

Say which of these to proceed with and I'll implement alongside the next hub's content.
