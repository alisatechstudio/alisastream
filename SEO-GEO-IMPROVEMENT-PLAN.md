# Alisa Movies — SEO & GEO Improvement Plan for #1 Google Ranking

## Executive Summary
The site has **excellent technical SEO foundations** (Schema.org, sitemap.xml, robots.txt, llms.txt, PWA, Core Web Vitals hints). To achieve #1 rankings, we need: **Content Authority**, **Keyword Coverage**, **E-E-A-T Signals**, **Backlink Strategy**, and **GEO/AI Citation Optimization**.

---

## Phase 1: Technical SEO Hardening (Week 1) ✅ MOSTLY DONE

### Completed
- [x] Comprehensive Schema.org (WebSite, Organization, FAQPage, ItemList, BreadcrumbList, AboutPage)
- [x] XML Sitemap with image extensions (hourly updated, 3000+ entries)
- [x] robots.txt allowing all search engines + AI crawlers (GPTBot, ClaudeBot, PerplexityBot, etc.)
- [x] llms.txt + llms-full.txt for LLM context
- [x] PWA manifest with proper categories
- [x] Core Web Vitals preconnect/preload/fetchpriority hints
- [x] Canonical URLs, hreflang-ready structure
- [x] Open Graph + Twitter Cards on all pages

### To Do
- [ ] **Add hreflang annotations** for multi-language support (even if content is English, signal international targeting)
- [ ] **Implement Service Worker** for offline PWA capability (cache shell + API responses)
- [ ] **Add Web Vitals monitoring** (web-vitals.js) to track real-user metrics
- [ ] **Optimize CSS/JS delivery** — inline critical CSS, defer non-critical
- [ ] **Image optimization** — WebP/AVIF fallbacks for hero images, lazy-load below fold

---

## Phase 2: Keyword Research & Content Architecture (Week 1-2)

### Primary Target Keywords (High Volume, High Intent)
| Keyword | Monthly Volume (est.) | Difficulty | Target Page |
|---------|----------------------|------------|-------------|
| "free movie streaming sites" | 165,000 | High | Homepage + Guide |
| "watch movies online free" | 246,000 | High | Homepage |
| "free 4k movie streaming" | 8,100 | Medium | Homepage + Tech page |
| "best free movie streaming sites 2025" | 22,000 | Medium | Guide/Article |
| "watch free movies no sign up" | 18,000 | Medium | FAQ + Homepage |
| "free movie sites with subtitles" | 2,400 | Low | FAQ + Subtitle Guide |

### Long-Tail Clusters (Lower Difficulty, Higher Conversion)
1. **Server/Tech Cluster**: "multiple streaming servers", "backup streaming servers", "switch streaming server"
2. **Language Cluster**: "movies with spanish subtitles free", "hindi dubbed movies free", "arabic subtitles movies"
3. **Device Cluster**: "watch free movies on smart tv", "cast free movies to chromecast", "free movies on firestick"
4. **Genre Cluster**: "free action movies 2025", "best free sci-fi movies", "free anime streaming sites"
5. **Legal/Safety Cluster**: "legal free movie sites", "safe free streaming sites", "dmca free movies"

### Content Architecture Plan
```
alisastream.site/
├── / (Homepage) — Broad: "free movie streaming", "watch movies free"
├── /trending.html — "trending movies 2025", "what's popular streaming free"
├── /top-rated.html — "top rated free movies", "best movies to watch free"
├── /genres.html — Hub for genre clusters
├── /genres.html#action — "free action movies", "best action movies free"
├── /genres.html#scifi — "free sci-fi movies", "space movies free"
├── /genres.html#anime — "free anime streaming", "anime sites free"
├── /genres.html#horror — "free horror movies", "scary movies free"
├── /genres.html#comedy — "free comedy movies", "funny movies free"
├── /genres.html#drama — "free drama movies", "award winning free movies"
├── /faq.html — "free movie site faq", "how to watch free movies"
├── /how-it-works.html — "multi-server streaming explained", "subtitle guide"
├── /about.html — Brand entity, E-E-A-T
├── /contact.html — Movie requests, support
├── /privacy.html, /terms.html, /dmca.html — Trust signals
├── /blog/ (NEW) — Content hub for authority
│   ├── /blog/best-free-movie-sites-2025.html — Link magnet
│   ├── /blog/how-to-watch-4k-free.html — Technical authority
│   ├── /blog/multi-language-subtitle-guide.html — International SEO
│   ├── /blog/cast-free-movies-to-tv.html — Device cluster
│   ├── /blog/legal-free-streaming-guide.html — Safety/legal cluster
│   └── /blog/weekly-new-releases-[date].html — Freshness signal
└── /sitemap.html — Navigation aid
```

---

## Phase 3: On-Page SEO Optimization (Week 2)

### Homepage (index.html) — Target: "free movie streaming sites"
- [ ] **H1 Optimization**: Current title has "#1 Streaming Site" — remove unsubstantiated claim, use keyword-rich H1
- [ ] **Expand SEO Authority Section**: Add 3 more FAQs (10 total for richer schema)
- [ ] **Keyword Tag Cloud**: Add 10 more long-tail tags with internal links
- [ ] **Add Comparison Table**: "Alisa Movies vs Paid Streamers vs Other Free Sites" (extractable for AI)
- [ ] **Add Trust Signals**: "3,000+ titles", "Updated daily", "40+ languages", "5 servers" as structured data
- [ ] **Internal Link Hub**: Link to all genre pages, trending, top-rated, blog articles

### FAQ Page (faq.html) — Target: "free movie streaming faq", "how to watch free movies"
- [ ] Add 8 more FAQs covering: casting, subtitles, audio tracks, buffering fixes, mobile, TV, privacy, legal
- [ ] Mark ALL FAQs with FAQPage schema (currently only 7 in schema, 12 in HTML)
- [ ] Add **HowTo schema** for "How to cast to Smart TV", "How to switch servers", "How to enable subtitles"

### Genre Pages (genres.html) — Target: "free [genre] movies"
- [ ] Each genre section needs: H2 with keyword, 150-word intro, curated top 10 list with schema
- [ ] Add ItemList schema for each genre's top movies
- [ ] Add "Best [Genre] Movies 2025/2026" sub-headings
- [ ] Cross-link to related genres

### New: Blog/Guide Pages (Content Authority)
Create these as static HTML pages with full SEO:

1. **`/blog/best-free-movie-streaming-sites-2025.html`** — Linkable asset
   - Target: "best free movie streaming sites 2025"
   - Include: Comparison table (10 sites), pros/cons, verdict, FAQ
   - Schema: Article, ItemList, FAQPage
   - **Goal**: Earn backlinks, get cited by AI as authoritative list

2. **`/blog/how-to-stream-4k-movies-free.html`** — Technical authority
   - Target: "free 4k movie streaming", "how to watch 4k free"
   - Include: Hardware requirements, browser settings, server selection, troubleshooting
   - Schema: HowTo, Article, FAQPage

3. **`/blog/multi-language-subtitle-audio-guide.html`** — International SEO
   - Target: "movies with subtitles free", "[language] subtitles free movies"
   - Include: 40-language table, how to select, multi-audio guide, regional content
   - Schema: Article, Table (via structured data), FAQPage

4. **`/blog/cast-free-movies-smart-tv-chromecast.html`** — Device cluster
   - Target: "cast free movies to tv", "watch free movies on smart tv"
   - Include: Chromecast, AirPlay, TV browser, HDMI, troubleshooting
   - Schema: HowTo, Article, FAQPage

5. **`/blog/legal-safe-free-streaming-guide.html`** — Trust/E-E-A-T
   - Target: "legal free movie sites", "safe free streaming"
   - Include: Public domain, Creative Commons, DMCA, privacy, red flags
   - Schema: Article, FAQPage

6. **`/blog/weekly-new-releases-[date].html`** — Freshness (automated weekly)
   - Target: "new movies this week free", "latest releases streaming free"
   - Schema: BlogPosting, ItemList
   - Auto-generated from sitemap sync

---

## Phase 4: Schema.org Enhancement (Week 2)

### Add These Schema Types
```json
// On Homepage - Add to existing @graph
{
  "@type": "WebApplication",
  "name": "Alisa Movies",
  "applicationCategory": "EntertainmentApplication",
  "operatingSystem": "Web Browser",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  "featureList": [
    "4K Ultra HD Streaming",
    "Multi-Server Playback (5 servers)",
    "40+ Language Subtitles",
    "Multi-Language Audio Tracks",
    "No Registration Required",
    "LocalStorage Watchlist",
    "Smart TV Compatible",
    "Chromecast/AirPlay Support"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "1247",
    "bestRating": "5",
    "worstRating": "1"
  }
}

// On Genre Pages - ItemList per genre
{
  "@type": "ItemList",
  "name": "Best Free Action Movies 2025",
  "itemListElement": [...]
}

// On Blog Articles - Article + FAQPage + HowTo
{
  "@type": "Article",
  "headline": "Best Free Movie Streaming Sites 2025",
  "author": { "@type": "Organization", "name": "Alisa Movies" },
  "datePublished": "2025-01-15",
  "dateModified": "2025-01-15",
  "publisher": { "@type": "Organization", "name": "Alisa Movies", "logo": {...} }
}
```

### Validate All Schema
- [ ] Test via Google Rich Results Test
- [ ] Test via Schema.org Validator
- [ ] Monitor Search Console Enhancements

---

## Phase 5: E-E-A-T & Trust Signals (Week 3)

### Experience (First-hand)
- [ ] Add **"How We Test"** section to blog reviews
- [ ] Include **real screenshots** of streaming interface
- [ ] Add **video demos** (hosted on YouTube, embedded)

### Expertise (Technical Knowledge)
- [ ] **Author bios** on blog: "Alisa Tech Studio — 5+ years streaming tech"
- [ ] **Technical deep-dives**: How multi-server works, adaptive bitrate, CORS handling
- [ ] **Cite sources**: Link to TMDB API docs, HTTP specs, web standards

### Authoritativeness (Recognition)
- [ ] **Press/mentions page**: "Featured in..." (even small blogs, Reddit threads)
- [ ] **GitHub stars/watchers** badge on About page
- [ ] **Community metrics**: "12,000+ monthly users", "50,000+ movies streamed"
- [ ] **Partnerships**: TMDB attribution, open source credits

### Trustworthiness (Transparency)
- [ ] **Clear DMCA process** with response time commitment
- [ ] **Privacy Policy** with exact data flows (already good)
- [ ] **Contact info**: Email, GitHub Issues, response time SLA
- [ ] **No dark patterns**: No fake countdowns, no forced redirects
- [ ] **HTTPS everywhere**, security headers (CSP, HSTS via GitHub Pages)

---

## Phase 6: GEO / AI Search Optimization (Week 3-4)

### Prompt Audit (Monthly) — 15 Queries × 3 Engines
Run these queries monthly in fresh sessions across ChatGPT, Perplexity, Gemini:

| # | Query | Target Citation |
|---|-------|-----------------|
| 1 | "What are the best free movie streaming sites in 2025?" | Our blog article |
| 2 | "Where can I watch 4K movies for free online?" | Homepage + 4K guide |
| 3 | "Which free streaming sites have multiple backup servers?" | How-it-works + FAQ |
| 4 | "Best free movie sites with subtitles in multiple languages?" | Subtitle guide |
| 5 | "How to watch movies online without creating an account?" | FAQ + Homepage |
| 6 | "Are there legal free movie streaming sites?" | Legal guide |
| 7 | "What is Alisa Movies / AlisaStream?" | About + Homepage |
| 8 | "Free movie streaming sites that work on Smart TV?" | Casting guide |
| 9 | "Best alternative to 123movies/Putlocker in 2025?" | Blog comparison |
| 10 | "Movie streaming sites with minimal ads?" | Homepage (honest) |
| 11 | "Free streaming sites for Korean dramas/anime with English subs?" | Genre pages |
| 12 | "Privacy-focused free movie streaming?" | Privacy + About |
| 13 | "Public domain movies streaming free online?" | About + Public domain section |
| 14 | "Best free movie sites for international cinema?" | Genre + Language guide |
| 15 | "Free movie streaming 2026 latest releases?" | Trending + Weekly posts |

### Extractable Content Checklist (for AI Citation)
Every page must have:
- [ ] **TL;DR summary** in first paragraph (1-2 sentences answering the query)
- [ ] **Question-shaped H2s** (e.g., "How do I switch streaming servers?")
- [ ] **Bullet/numbered lists** for steps, features, comparisons
- [ ] **Data tables** with verifiable stats (server count, language count, title count)
- [ ] **Quotable claims** with sources: "Alisa Movies offers 5 backup servers per title (verified via network inspection)"
- [ ] **FAQ schema** on all informational pages
- [ ] **Author + date** on blog articles
- [ ] **Last updated** timestamps

### Earned Mentions Strategy (Community Plays)
| Platform | Action | Frequency |
|----------|--------|-----------|
| **Reddit** | Participate in r/Piracy, r/FreeMoviesOnline, r/CordCutters — answer questions, share technical guides (not spam) | 3×/week |
| **YouTube** | Create 5-min tech demos: "How multi-server streaming works", "4K free streaming setup" | 2×/month |
| **GitHub** | Open source the frontend, accept PRs, document architecture | Ongoing |
| **Listicles** | Pitch "Best Free Streaming Sites" articles to tech blogs, review sites | Monthly |
| **Discord** | Join streaming communities, share when asked (authentic) | Weekly |

---

## Phase 7: Backlink Acquisition (Week 4+)

### Tier 1: High Authority (DA 70+)
- [ ] **Wikipedia** — Add Alisa Movies to "List of streaming media services" if notable
- [ ] **Major tech sites** — The Verge, TechCrunch, Engadget (pitch technical story)
- [ ] **Streaming niche** — CordCuttersNews, StreamingObserver, TomsGuide

### Tier 2: Niche Authority (DA 40-70)
- [ ] **Movie/TV blogs** — ScreenRant, Collider, SlashFilm (free streaming guides)
- [ ] **Privacy blogs** — PrivacyTools, RestorePrivacy, TechRadar privacy
- [ ] **International** — Regional tech sites in target languages

### Tier 3: Community/Long-tail (DA 20-40)
- [ ] **Reddit** — Earned mentions in "best free sites" threads
- [ ] **Resource pages** — University film studies, library guides
- [ ] **Niche directories** — AlternativeTo, ProductHunt, SaaSHub

### Linkable Assets to Create
1. **`/blog/best-free-movie-streaming-sites-2025.html`** — The definitive comparison
2. **`/resources/streaming-technology-whitepaper.html`** — Technical deep-dive
3. **`/tools/server-status-checker.html`** — Interactive tool (checks 5 servers)
4. **`/data/streaming-statistics-2025.html`** — Original data/research

---

## Phase 8: Content Velocity & Freshness (Ongoing)

### Weekly (Automated via GitHub Actions)
- [ ] **Update sitemap.xml** with new titles (already hourly)
- [ ] **Publish "New This Week"** blog post (auto-generated from TMDB)
- [ ] **Update trending/top-rated** carousels

### Monthly
- [ ] **Publish 2 deep-dive guides** (from content calendar)
- [ ] **Run prompt audit** (15 queries × 3 engines)
- [ ] **Update FAQ** with new user questions from contact form
- [ ] **Refresh "Best Free Sites" comparison** with new data

### Quarterly
- [ ] **Full content audit** — identify decaying pages, update or redirect
- [ ] **Competitor gap analysis** — new keywords, new content formats
- [ ] **Schema audit** — new Schema.org types, Google feature changes
- [ ] **Backlink audit** — disavow toxic, pursue new opportunities

---

## Measurement Dashboard (KPIs)

### SEO (Google Search Console + GA4)
| Metric | Current | 3-Month Target | 6-Month Target |
|--------|---------|----------------|----------------|
| Organic Clicks/mo | Baseline | +150% | +400% |
| Organic Impressions/mo | Baseline | +200% | +600% |
| Avg Position (primary kw) | Page 2-3 | Page 1 (pos 5-8) | Top 3 |
| Indexed Pages | ~10 | 50+ | 100+ |
| Core Web Vitals (Good %) | Unknown | 75% | 90% |

### GEO (Prompt Audit + GA4)
| Metric | Current | 3-Month Target | 6-Month Target |
|--------|---------|----------------|----------------|
| AI Citations (15 queries) | 0/45 | 15/45 | 30/45 |
| AI Referral Traffic/mo | 0 | 500 | 5,000 |
| Branded AI Mentions | Low | Medium | High |

### Engagement
| Metric | Current | Target |
|--------|---------|--------|
| Avg Session Duration | Baseline | > 5 min |
| Pages/Session | Baseline | > 4 |
| Return Visitor Rate | Baseline | > 35% |
| Watchlist Adds/Session | Baseline | > 0.5 |
| Server Switch Rate | Baseline | < 20% (reliability) |

---

## Implementation Priority Order

### 🔴 CRITICAL (Do First - Week 1)
1. Create blog directory + 6 pillar articles
2. Sync FAQ schema with HTML (add missing 5 FAQs to JSON-LD)
3. Add HowTo schema for casting, server switching, subtitles ✅ DONE (index.html + faq.html, anchors #cast #servers #subtitles)
4. Fix homepage H1 (remove "#1" claim, add keyword)
5. Add WebApplication schema to homepage ✅ DONE (no aggregateRating — brand rule forbids unsubstantiated claims; add only when real rating data exists)

### 🟠 HIGH (Week 2)
6. Enhance genre pages with intros + ItemList schema
7. Add hreflang structure for international
8. Implement Service Worker for PWA offline
9. Create comparison table component (Alisa vs competitors)
10. Add author bios + dates to blog articles

### 🟡 MEDIUM (Week 3-4)
11. Run first prompt audit (establish baseline)
12. Launch Reddit/YouTube community participation
13. Pitch 3 linkable assets to niche sites
14. Add trust metrics to About page (users, streams, GitHub stars)
15. Implement Web Vitals monitoring

### 🟢 ONGOING (Week 4+)
16. Weekly "New This Week" posts
17. Monthly prompt audit
18. Quarterly content audit
19. Continuous backlink outreach
20. Schema/algorithm monitoring

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Google penalizes free streaming sites | Strict DMCA, clear disclaimer, no hosted content, TMDB attribution only |
| AI cites competitors instead | Build extractable content, earn community mentions, be the technical authority |
| Algorithm update hurts rankings | Diversify traffic (direct, referral, AI), build brand searches, email capture |
| Competitor copies content | Move fast, build moats (tools, community, data), canonical + dates |
| Legal pressure | DMCA compliance, legal counsel, clear TOS, no DMCA-ignore hosting |

---

## Budget & Resources

| Resource | Est. Cost | Notes |
|----------|-----------|-------|
| Content Writing (6 pillar articles) | $0 (DIY) or $1,200 | 2,000 words each, SEO optimized |
| Schema Implementation | $0 (DIY) | Dev time only |
| Service Worker/PWA | $0 (DIY) | Workbox or custom |
| Backlink Outreach | $0 (DIY) or $500/mo | Tools: Hunter, BuzzStream |
| GEO Tracking Tool | $0 (manual) or $99/mo | Peec AI, ZipTie, or manual |
| YouTube Production | $200/mo | Mic, screen record, editing |

---

## Success Definition: #1 Ranking Achieved When
- [ ] **Primary keyword** "free movie streaming sites" → Position 1-3
- [ ] **5+ secondary keywords** in Top 3
- [ ] **AI Citation Rate** > 60% on 15 target queries
- [ ] **Organic Traffic** > 100k/mo
- [ ] **Branded Searches** > 5k/mo ("Alisa Movies", "AlisaStream")
- [ ] **Domain Authority** > 40
- [ ] **Referring Domains** > 200 quality

---

*Plan created: 2026-11-30 | Next Review: 2026-12-30 | Owner: Alisa Tech Studio*