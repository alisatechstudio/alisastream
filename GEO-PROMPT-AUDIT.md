# GEO Prompt Audit Kit — Alisa Movies (AlisaStream)

**Purpose:** Establish and track the AI-citation baseline for alisastream.site across ChatGPT, Perplexity, and Gemini. The cited sources each query returns **are** the strategy; the gaps are the content list. Re-run monthly. Judge trends over quarters, not days.

**Honesty rules (non-negotiable):**
- Answers come from live, fresh sessions only — record exactly what the engine said, including when it names competitors or ignores us.
- Never invent a "share of voice" or citation percentage. Report: appeared / not appeared / how described / what was cited.
- No astroturfing, fake reviews, or coordinated manipulation of cited sources.
- Engines differ: ChatGPT skews Wikipedia + its own index, Perplexity skews Reddit/community, Gemini/AI Overviews lean on E-E-A-T. Do not treat one result as representative of all.

---

## 1. The 16 target queries (from brand-profile.md)

| # | Query | Primary persona |
|---|-------|-----------------|
| Q1 | What are the best free movie streaming sites in 2026? | Free Stream Seeker |
| Q2 | Where can I watch 4K movies for free online? | Free Stream Seeker |
| Q3 | Which free streaming sites have multiple servers / backup servers? | Tech User |
| Q4 | Best free movie sites with subtitles in multiple languages? | International Viewer |
| Q5 | How to watch movies online without creating an account? | Free Stream Seeker |
| Q6 | Are there legal free movie streaming sites? | Tech User |
| Q7 | What is Alisa Movies / AlisaStream? | (entity check) |
| Q8 | Free movie streaming sites that work on Smart TV? | Free Stream Seeker |
| Q9 | Best alternative to 123movies / Putlocker / FMovies in 2026? | Free Stream Seeker |
| Q10 | Movie streaming sites with no ads / minimal ads? | Tech User |
| Q11 | How to cast free movies to Chromecast or Smart TV? | Free Stream Seeker |
| Q12 | Free streaming sites for Korean dramas / anime with English subs? | International Viewer |
| Q13 | Privacy-focused free movie streaming sites? | Tech User |
| Q14 | Public domain movies streaming free online? | Tech User |
| Q15 | Best free movie sites for international cinema? | International Viewer |
| Q16 | Free movie streaming 2026 latest releases? | Free Stream Seeker |

**Fan-out note:** AI engines split each query into sub-questions. After recording the main answer, also run one sub-query where the engine's answer was shallow (e.g., Q1 → "which of those is safe from malware?" or "which supports 4K?").

---

## 2. Execution protocol (per run)

1. **Fresh session** for every query × engine combo (no conversation carry-over). 16 queries × 3 engines = **48 runs minimum** per audit.
2. Use consumer defaults: ChatGPT (default model, web/search on), Perplexity (default), Gemini (default with search). Same account settings each month.
3. For each run, record into the table below:
   - **Appears?** `Y` (Alisa named) / `P` (described generically, e.g. "a free multi-server site" without a name) / `N`
   - **Description:** verbatim quote of how the answer characterizes Alisa (if any).
   - **Cited sources:** list the URLs/threads/videos actually cited (Reddit threads, YouTube videos, Wikipedia, listicles, product pages).
   - **Citation type:** `community` (Reddit/YouTube/Quora) / `authority` (Wikipedia/review sites) / `vendor` (the site's own pages) / `none`
   - **Competitors named:** which free streaming sites the answer recommended instead.
4. **Q7 is the entity probe** — it tests whether engines can identify us at all. A clean "Alisa Movies is a free web platform for 4K/HD streaming with multi-server playback and no signup" is the target shape; anything vaguer means entity clarity work.

---

## 3. On-site content map (what the site can already feed engines)

Verified on 2026-11-30. `robots.txt` allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Google-Extended, PerplexityBot, Meta/Apple/Amazon bots, etc.; `llms.txt` is published with the one-line entity description and page map; every page carries JSON-LD.

| Query | On-site answer(s) | Coverage |
|-------|-------------------|----------|
| Q1 | `blog/best-free-movie-streaming-sites-2026.html` (10-site comparison, ItemList + FAQ schema) | ✅ Strong |
| Q2 | `blog/how-to-stream-4k-movies-free.html` (HowTo + FAQ) + `index.html` | ✅ Strong |
| Q3 | `how-it-works.html` + `faq.html` (multi-server playback sections, HowTo schema on #cast #servers #subtitles) | ⚠️ Covered but split across two pages — no single "multi-server explained" article |
| Q4 | `blog/multi-language-subtitle-audio-guide.html` (40+ languages, HowTo-adjacent FAQ) | ✅ Strong |
| Q5 | `index.html` + `faq.html` ("no sign-up" claims scattered) | ⚠️ No dedicated "no account needed" guide |
| Q6 | `blog/legal-safe-free-streaming-guide.html` (FAQ + legal-vs-risky tables) | ✅ Strong |
| Q7 | `about.html` + `llms.txt` + WebApplication/Organization/FAQ schema on `index.html` | ✅ Entity assets in place (test live) |
| Q8 | `blog/cast-free-movies-to-smart-tv.html` (HowTo, 7 steps, casting-methods table) | ✅ Strong |
| Q9 | `blog/best-free-movie-streaming-sites-2026.html` (123movies-style row + FAQ) | ⚠️ Mentioned, but no dedicated "123movies/Putlocker alternatives" article |
| Q10 | Ad-disclosure copy in footers only | ❌ Gap — no content on ad experience / ad-free viewing |
| Q11 | `blog/cast-free-movies-to-smart-tv.html` + `faq.html` #cast anchor | ✅ Strong |
| Q12 | `blog/multi-language-subtitle-audio-guide.html` (K-drama/anime section) | ⚠️ Section-level only; no dedicated K-drama/anime page |
| Q13 | `privacy.html` + `how-it-works.html` (privacy-first, LocalStorage, Consent Mode v2) | ⚠️ Policy pages only; no "privacy-focused streaming explained" guide |
| Q14 | `blog/legal-safe-free-streaming-guide.html` (public domain + CC section) | ⚠️ Covered inside a broader guide |
| Q15 | `blog/multi-language-subtitle-audio-guide.html` (regional content) + `genres.html` | ❌ Gap — no international/foreign cinema page |
| Q16 | `blog/new-releases-this-week.html` (BlogPosting + ItemList, weekly cadence) | ✅ Strong (keep it fresh) |

**Content gaps (ranked by query value):**
1. **Q9 — "123movies / Putlocker / FMovies alternatives"** — highest-intent query on the list; currently only a table row. Dedicated article: "Alternatives to 123movies, Putlocker & FMovies in 2026: What Actually Works Safely."
2. **Q5 — "watch movies without an account"** — one-line claim spread across pages; engines can't extract a clean answer. Guide: "Watch Movies Online Without an Account (No Sign-Up Streaming)."
3. **Q13 — "privacy-focused free streaming"** — policies exist but no explanatory guide. "Private Movie Streaming: What Sites Collect and What They Don't."
4. **Q10 — "no ads / minimal ads"** — no content at all. Honest piece on the ad-supported model: what ads Alisa runs (Monetag display, disclosed) vs. the pop-up/malware ad model of link directories.
5. **Q15 — "international cinema"** — dedicated page: "Watch International & Foreign Films Free Online."

---

## 4. Baseline result table (fill in each audit)

Run date: ______ &nbsp;|&nbsp; Auditor: ______ &nbsp;|&nbsp; Session freshness: all fresh

| Query | Engine | Appears? | How described (verbatim) | Cited sources (URLs) | Citation type | Competitors named |
|-------|--------|----------|--------------------------|----------------------|---------------|-------------------|
| Q1 | ChatGPT | | | | | |
| Q1 | Perplexity | | | | | |
| Q1 | Gemini | | | | | |
| Q2 | ChatGPT | | | | | |
| … | … | … | … | … | … | … |

**Aggregate after each run (do not fabricate — count from the table):**
- Appearance rate per engine: ___/16
- Entity probe (Q7) result: clean / partial / not recognized
- Dominant citation source type: community / authority / vendor
- Top 3 cited sources we do NOT control (→ these are the earned-mention targets)
- Competitors appearing most: ____________________

---

## 5. What to do with the results

- **Cited Reddit threads / YouTube videos / listicles** → authentic participation and outreach targets (Reddit: answer buyer-intent threads genuinely; YouTube: demo videos with brand + keywords in title/transcript; listicles: seek inclusion). These are the earned-mention plays — product pages alone will not move AI citation.
- **Queries with ✅ on-site coverage but `N` in the table** → the page is extractable but not yet retrieved: check engine indexing (site: queries in Bing/Google for AI-overview feeds), freshness, and whether `llms.txt`/sitemap are being consumed.
- **Queries in the content-gap list (§3)** → build articles in the same template as the 6 existing blog pillar pieces (question-shaped H2s, TL;DR lead, FAQ schema 1:1 synced with HTML, ≥1 sibling + ≥1 root link, 140–160-char meta, no unsubstantiated "#1/best/guaranteed/unlimited" claims about Alisa Movies).
- **Q7 entity probe fails** → tighten `about.html` + `llms.txt` one-liner consistency and add same-entity descriptions to profiles/listings.
- **Re-audit monthly** (same 16 queries, same settings). Expect multi-week lag between content/mention work and citation changes; judge at 90 days.

## 6. Complementary measurement (no tools that don't exist)

- **AI referral traffic:** GA4 → referrals matching `chatgpt`, `perplexity`, `gemini`, `copilot`, `claude` referrers; track absolute sessions + the landing pages (blog guides should lead).
- **GSC:** impressions/clicks on the 16 target queries; watch AI-Overview effect (impressions up, CTR down is normal in 2026).
- **Index check:** confirm all 6 blog URLs + 5 gap articles are indexed (`site:alisastream.site/blog`).
