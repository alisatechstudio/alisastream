# Audience Research: Alisa Movies (AlisaStream)

## Primary Audience: "The Free Stream Seeker"

### Demographics
- **Age:** 18-45 (core: 22-35)
- **Gender:** All genders, slight male skew (60/40)
- **Income:** Low-to-middle ($15k-$75k), students, early-career, cost-conscious households
- **Geography:** Global — strong in US, India, Brazil, Philippines, Indonesia, Mexico, Europe
- **Device:** Mobile-first (65%), desktop (25%), Smart TV/Tablet (10%)

### Psychographics
- **Values:** Freedom, privacy, convenience, variety, cost savings
- **Frustrations:** Subscription fatigue (avg 3-4 paid services), geo-blocks, buffering, mandatory sign-ups, invasive ads, malware risk on free sites
- **Motivations:** "I want to watch [specific movie] tonight without paying another $15/month"
- **Behaviors:** Search-driven discovery, server-hopping when buffering, subtitle-dependent for non-native content, casts to TV for "real" viewing

### Jobs-to-be-Done (JTBD)
1. **Core:** "Find and watch any movie/TV show free, in HD/4K, right now, no hassle"
2. **Discovery:** "Browse what's trending or highly rated to decide what to watch"
3. **Accessibility:** "Watch with subtitles in my language / switch audio to my language"
4. **Reliability:** "If one stream fails, instantly switch to a backup without re-searching"
5. **Privacy:** "Track my watchlist without creating an account or giving my email"
6. **Device Flexibility:** "Start on phone, finish on TV via Chromecast/AirPlay"

### Pain Points (Voice of Customer)
> "I'm tired of paying for Netflix, Disney+, HBO, Prime... just to watch one show on each"
> "Free sites are full of pop-ups, malware, and broken links"
> "I need Spanish subtitles for my parents — most sites only have English"
> "My internet isn't great — I need a site with backup servers that actually work"
> "I don't want to make an account just to save a movie for later"
> "Half these 'free' sites redirect me to spam or ask for credit card"

### Search Language (Exact Phrases Used)
- "watch movies online free no sign up"
- "free 4k movie streaming sites"
- "best free movie sites 2025 reddit"
- "movie streaming sites with multiple servers"
- "free movies with subtitles [language]"
- "how to watch [movie name] free online"
- "sites like 123movies that still work"
- "free movie streaming no ads"
- "watch movies on smart tv free"
- "privacy friendly free streaming"

### Content Consumption Habits
- **Reddit:** r/Piracy, r/FreeMoviesOnline, r/StreamingSites, r/CordCutters
- **YouTube:** Tech channels reviewing free streaming sites, "best free movie sites" videos
- **Discord:** Private servers sharing working links
- **Search:** Google "watch [movie] free", "best free streaming sites [year]"
- **Social:** TikTok/Reels showing "hidden gem" free streaming sites

## Secondary Audience: "The International Viewer"

### Demographics
- **Regions:** Latin America, Southeast Asia, Middle East, Eastern Europe, Africa
- **Languages:** Spanish, Portuguese, Hindi, Arabic, Indonesian, Tagalog, French, Turkish
- **Context:** Limited paid streaming availability, expensive relative to income, strong subtitle dependence

### Unique Needs
- **Multi-audio:** Dubbed tracks preferred over subtitles for family viewing
- **Regional content:** Bollywood, K-drama, Anime, Telenovelas, Turkish dizis
- **Low-bandwidth:** Adaptive bitrate critical, 720p often max sustainable
- **Mobile data:** Data-saver modes, offline download desire (not supported)

### Search Language
- "ver peliculas gratis online subtituladas"
- "assistir filmes online grátis dublado"
- "무료 영화 스트리밍 사이트"
- "anime streaming gratis sub indo"
- "film streaming gratuit vostfr"

## Tertiary Audience: "The Privacy-Conscious Tech User"

### Demographics
- **Age:** 25-40, technical background
- **Values:** Data sovereignty, open web, anti-tracking, minimalism
- **Tools:** uBlock Origin, Privacy Badger, Firefox/ Brave, VPN, Pi-hole

### Unique Needs
- **No JS tracking:** Prefers static sites, LocalStorage over cookies
- **Transparency:** Wants to know data flows, consent controls (Google Consent Mode v2)
- **Open source:** Appreciates GitHub-hosted, inspectable code
- **Standards:** PWA, web components, semantic HTML, accessibility

### Search Language
- "privacy focused movie streaming"
- "no tracking free movie site"
- "localstorage watchlist movie site"
- "github pages movie streaming"
- "open source movie streaming frontend"

## Audience Journey Map

### Awareness
- **Trigger:** Wants to watch specific title, subscription fatigue, friend recommendation
- **Search:** "watch [movie] free", "best free movie sites 2025"
- **Touchpoints:** Reddit threads, YouTube reviews, Google results, TikTok/Reels

### Consideration
- **Evaluates:** Does it have the title? Quality? Subtitles? Ads? Sign-up required? Safety?
- **Comparison:** 3-5 sites tested in one session
- **Decision Factors:** Title availability > video quality > subtitle langs > server reliability > ad load > privacy

### First Use
- **Actions:** Search title → select server → test playback → enable subtitles → (maybe) add to watchlist
- **Friction Points:** Server 1 fails → switch to Server 2 → subtitle sync → cast to TV
- **Success Metric:** Plays full movie without fatal error

### Retention
- **Triggers:** New release notification (mental), "what's trending" browse, watchlist resume
- **Habits:** Weekly visit for new releases, weekend binge sessions
- **Churn Risks:** Title unavailable, chronic buffering, aggressive ads, site down

### Advocacy
- **Shares:** "This site actually works" on Reddit/Discord, recommends to friends
- **Content:** "Best free streaming sites" posts mentioning Alisa Movies
- **Feedback:** Movie requests via contact form, bug reports

## Content Gaps to Fill (Per Audience Needs)

### For Primary Audience
- [ ] "How to switch streaming servers when buffering" (video + article)
- [ ] "Best subtitle languages available on Alisa Movies" (table)
- [ ] "Casting to Smart TV: Chromecast vs AirPlay vs Browser" (guide)
- [ ] "Weekly 'New This Week' catalog update posts" (recurring)
- [ ] "Genre deep-dives: Best Action/Sci-Fi/Horror on Alisa Movies" (cluster)

### For International Audience
- [ ] "Multi-audio guide: How to switch dubbed audio tracks" (video)
- [ ] "Regional content spotlights: Bollywood/K-drama/Anime/Turkish" (cluster)
- [ ] "Low-bandwidth streaming tips: 720p, data saver, server selection" (guide)
- [ ] Subtitle language coverage matrix (40+ languages documented)

### For Privacy Audience
- [ ] "How Alisa Movies protects your privacy: Technical deep-dive" (article)
- [ ] "LocalStorage vs Cookies: Why your watchlist stays private" (explainer)
- [ ] "Google Consent Mode v2: What it means for you" (transparency)
- [ ] "Self-hosting Alisa Movies frontend: GitHub Pages guide" (technical)

## Measurement Signals (Qualitative + Quantitative)
- **Search Console:** Queries driving impressions/clicks (match to audience language)
- **GA4:** Language, geography, device, engagement time, return rate
- **Server Logs:** Server switch frequency, subtitle selection rates, error rates
- **Contact Form:** Movie requests, language requests, bug reports (categorize)
- **Reddit/Discord Monitoring:** Brand mentions, sentiment, feature requests
- **Prompt Audit:** Monthly AI citation check for 15 target queries