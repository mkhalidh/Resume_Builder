# Keyword Hubs & Content Plan

Source data: 7 Ahrefs exports in `docs/*.csv` (Content Gap vs. zety/novoresume/resumegenius/kickresume/enhancv + 3 Keywords Explorer matching-terms batches). 2,587 unique keywords → 2,244 kept after removing brand names (teal, resumenerd, rezi, etc.), off-topic junk (cv axle/joint — car parts; rdw-cv — blood test), and non-English rows. Full labeled dataset: `docs/keyword-clusters-full.csv` (2,244 rows, all columns, sorted by hub then volume) — use that file as the source of truth when picking additional spoke topics beyond what's listed below.

**Grouping method:** each keyword's Ahrefs "Parent Keyword" (matching-terms exports) plus rule-based topic matching on the content-gap keywords. "Opportunity" = a competitor (zety/novoresume/resumegenius/kickresume/enhancv) ranks for it and we don't — proven demand, not a guess.

**Caveat on KD:** several long-tail rows show `KD 0`. For genuinely low-volume long-tail terms this usually means real low competition, but treat any `KD 0` alongside high volume (5,000+) with some skepticism — it can mean Ahrefs has insufficient backlink data to score it rather than "free win." Sanity-check by looking at the Opportunity position column: if a competitor sits at position 1-10 with `KD 0`, that's a strong, validated target. If no competitor ranks and volume is very high, don't take `KD 0` at face value.

---

## Hub priority (why this order)

| # | Hub | Volume | Status | Why this order |
|---|---|---|---|---|
| 1 | **Resume Summary & Objective** | 133K | Existing pillar (`resume-summary-that-doesnt-sound-generic`, pos ~31) | Already has traction — cheapest next wins are spokes linking into a page Google already trusts somewhat |
| 2 | **Action Verbs & Word Choice** | 173K | Existing pillar (`action-verbs-to-replace-responsible-for`) | Same reason — expand what's already indexed before starting new topics |
| 3 | **Resume Skills Section** | 248K | New | Best risk/reward of any new hub: mostly KD 0-10, dozens of proven competitor rankings at position 1 |
| 4 | **CV vs Resume & CV Basics** | 590K | New | High volume, mostly low KD on the informational terms (avoid `cv maker`/`cv template` — those are KD 45-81, tool-intent, skip for now) |
| 5 | **What is a Resume / Resume Basics** | 122K | New — becomes the site's master pillar | `how to write a resume` is 70K volume, KD 0, zety ranks #1 — ambitious but the clearest "we could actually own this" signal in the whole dataset |
| 6 | **ATS & Resume Tools** | 163K | New | Several KD-0 terms where a competitor ranks #1 (`resume checker`, `ats resume checker`) — content works now, could justify an actual checker *feature* later |
| 7 | **Resume Format & Templates** | 696K | Existing pillar (`only-resume-format-guide-you-need`) | Root term `resume format` is KD 75 (hard) — don't chase it; add spokes on the long-tail template variations instead (google docs, harvard, ATS-friendly) |
| 8 | **Resume Examples (by role/industry)** | 269K | New — programmatic | Naturally many small pages (nurse resume example, customer service resume examples, etc.) — good fit for a repeatable template once the format is proven, good for sustaining a daily cadence |
| 9 | **Interview Prep & Application Questions** | 136K | New — secondary | Adjacent to resume-writing (same searcher, later funnel stage) — good for internal linking/return visits, not core |
| 10 | **Cover Letter** | 1.96M | **Decision needed** | Biggest volume in the whole dataset by far, but the product has no cover-letter tool (checked: not in `src/`, only a dead Footer link). Two options below. |
| — | Resignation/Notice | 120K | Skip / optional | Off-topic for a resume tool — only revisit if the above hubs are exhausted |
| — | Resume Bullet Points & Achievements | 6K | Fold in, not standalone | Too small for its own hub — use as subheadings inside the Resume Skills and Resume Format pillars |

**Cover Letter decision:** volume dwarfs everything else, but building content for a feature that doesn't exist yet is a real strategic call, not just a content one.
- **Option A (recommended to start):** content-only — write the long-tail, low-KD pages (`what is a cover letter`, `how long should a cover letter be`, `cover letter format`) with a CTA back to the resume builder, no new tool. Low risk, captures some of the volume.
- **Option B:** treat this hub as the business case for an actual cover-letter builder feature, and hold the content until that ships so content and product launch together. Bigger bet, bigger payoff (this hub alone is bigger than every other hub combined).

This is a product decision, not something to default on — flag it back when ready to sequence Cover Letter.

---

## Hub → Category → Post structure

For each hub, one **pillar post** (broad, comprehensive, targets the highest-volume head term) plus several **spoke posts** (narrower, targets one long-tail term each, links back to the pillar). Categories below are the keyword clusters that map to spoke posts — pull more from `keyword-clusters-full.csv` once these are written.

### 1. Resume Summary & Objective (expand existing pillar)
Pillar: `resume-summary-that-doesnt-sound-generic` (already live)
Spokes to add:
- "Resume Objective Examples" → `resume objective examples` (9.9K), `resume objective` (4.3K)
- "Professional Summary for a Resume (With Examples)" → `professional summary for resume` (8.7K), `what is a resume summary` (7.3K)
- "Resume Summary vs. Objective: Which Do You Need?" → `objective summary` (11K)

### 2. Action Verbs & Word Choice (expand existing pillar)
Pillar: `action-verbs-to-replace-responsible-for` (already live)
Spokes to add:
- "Words to Describe Yourself on a Resume" → `words to describe yourself` (30K), `adjectives to describe yourself` (19K)
- "Synonyms for Common Resume Words" → `proficient synonym` (11K), `skilled synonym` (6.3K), `synonym for responsible` (3.3K), `synonyms for excellent` (3.8K)

### 3. Resume Skills Section (new pillar)
Pillar: "What Skills to Put on a Resume (With Examples)" → `resume skills` (14K), `skills to put on a resume` (13K)
Spokes:
- "Hard Skills vs. Soft Skills for a Resume" → `hard skills for resume` (8.4K)
- "Technical Skills to List on a Resume" → `technical skills` (20K), `technical skills examples` (6.5K)
- "How to List Skills on a Resume" → `skills to list on resume` (5.7K), `skills to add to resume` (6.9K)

### 4. CV vs Resume & CV Basics (new pillar)
Pillar: "CV vs. Resume: What's the Difference?" → `cv vs resume` (31K), `what is a cv vs resume` (53K)
Spokes:
- "What Is a CV? (Full Guide)" → `what is a cv` (51K), `cv meaning` (20K)
- "CV Examples" → `cv examples` (13K)
Avoid: `cv maker`, `cv template` (KD 45-81, tool-intent — not a content play)

### 5. What is a Resume / Resume Basics (new master pillar)
Pillar: "How to Write a Resume (Complete Guide)" → `how to write a resume` (70K, KD 0, zety #1)
Spokes:
- "How Long Should a Resume Be?" → `how long should a resume be` (11K)
- "Best Font for a Resume" → `best font for resume` (8.7K)
- "How to Write a Resume With No Experience" → `how to write a resume with no experience` (2K)

This pillar should sit at the top of the internal-link graph (see structure below) since it's the broadest, most foundational topic.

### 6. ATS & Resume Tools (new pillar)
Pillar: "Is Your Resume ATS-Friendly? How to Check" → `ats resume` (30K), `ats resume checker` (18K, KD 0, kickresume #1)
Spokes:
- "Free Resume Checker Tools Compared" → `resume checker` (19K, KD 0, enhancv #1)
- "ATS Resume Keywords: What They Are and How to Use Them" → `ats keywords` (1.1K), `resume ats keywords` (1.6K)

### 7. Resume Format & Templates (expand existing pillar)
Pillar: `only-resume-format-guide-you-need` (already live) — do not target bare `resume format` (KD 75)
Spokes to add:
- "Resume Templates for Google Docs" → `resume template google docs` (18K), `resume templates google docs` (9.6K)
- "Harvard Resume Template Guide" → `harvard resume template` (19K)
- "Simple Resume Template" → `simple resume template` (8.6K)

### 8. Resume Examples by Role (new, programmatic — good for daily cadence)
Pillar: "Resume Examples by Job and Industry" (index/hub page linking to every role spoke)
Spokes (one per role, same template, swap examples/keywords):
- Customer service, nursing, student/college, federal, data analyst — pull more roles from `keyword-clusters-full.csv` (Resume Examples hub) as you go

### 9. Interview Prep & Application Questions (secondary)
Pillar: "Common Interview Questions and How to Answer Them"
Spokes: "Why Should We Hire You?", "What Are Your Weaknesses?", "Reasons for Leaving a Job"

---

## Site structure & internal linking

**Don't change the URL structure.** Routes stay flat — `/blog/:slug` for every post, no `/blog/category/...` path. Adding a category segment would mean redirects and more moving parts for no real benefit at this content volume. Hubs are a **content/linking concept**, not a URL concept.

**How the hub-spoke linking actually works:**
1. Every spoke post links back to its pillar post (e.g., "Resume Objective Examples" links to "Resume Summary & Objective" pillar) — this is the most important link, concentrates relevance signal on the pillar.
2. Every pillar post links out to all its current spokes, updated each time a new spoke is published.
3. Spoke posts within the same hub link to each other where it makes sense in the text (not forced) — e.g., "Words to Describe Yourself" can naturally link to "Synonyms for Common Resume Words."
4. Every post — pillar or spoke — includes at least one contextual link to `/builder` or `/templates` (the actual product), not just a generic nav link. This is what turns content traffic into product usage.

**Practical implementation (light touch, no route changes):**
- Add a `hub` field to each post object in `src/blog/posts.js` (e.g., `hub: "resume-skills"`). Doesn't affect URLs, just lets `Blog.jsx` group posts by hub visually and lets each `BlogPost.jsx` render a "More in this topic" links block by filtering posts with the same `hub` value.
- On the pillar post specifically, hardcode a "Related guides" section linking to its known spokes (safer than relying purely on the `hub` filter, since a hub should have exactly one pillar at the top, not a flat list).
- Blog index page (`/blog`) shows posts grouped under hub headings instead of one flat chronological list — gives Google (and readers) more discoverable internal link paths per page, which also helps the slow-indexing issue flagged earlier.

This is a code change (touches `posts.js`, `Blog.jsx`, `BlogPost.jsx`) — not done yet, just the plan. Say the word when ready and it gets implemented alongside the first new hub (Resume Skills), so the linking pattern ships with real content instead of as a separate empty-shell refactor.

---

## Daily posting cadence

Given the hub sizes above, realistic sequencing for daily/near-daily publishing without running out of validated topics:
- **Weeks 1-2:** finish the spokes for hubs #1-2 (existing pillars) — 5 posts
- **Weeks 3-6:** hub #3 (Resume Skills) — pillar + ~6-8 spokes
- **Weeks 7-10:** hub #4 (CV vs Resume) — pillar + ~5 spokes
- **Weeks 11-12:** hub #5 (Resume Basics master pillar) + first spokes
- **Ongoing after that:** hub #8 (Resume Examples by role) is built for sustained daily output — same template, new role each time, effectively unlimited spokes as long as roles keep coming from the CSV

Each post you send me, I'll turn into a draft; confirm which hub/spoke you're bringing before you send the content so it slots into the right pillar's link block.
