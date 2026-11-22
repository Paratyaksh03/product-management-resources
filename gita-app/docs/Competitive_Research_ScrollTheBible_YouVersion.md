# Competitive Research: "Scroll The Bible" and YouVersion Bible App

| | |
|---|---|
| Author | APM (draft for Senior PM review) |
| Date | 22 Nov 2026 |
| Relates to | BRD v0.3, Sections 1-7 (Hook mapping in Section 7) |
| Method | Web search results and snippets only. Direct page fetches (App Store, Play Store, review sites) were blocked in this research environment, so **no store page was read first-hand**. Every number below comes from a search snippet of the cited page, and the "accessed" date is the date of the search (22 Nov 2026) unless a publication date is given. |

**Confidence tags:** **[V]** confirmed by two or more independent sources, or by the publisher's own release repeated by press. **[S]** single source, or self-reported by the developer. **[U]** unverified or conflicting; do not quote externally.

---

## 1. Which app is "Scroll the Bible"?

At least seven apps in the stores use this name or this idea. The one the founder most likely means:

**Scroll The Bible**, by Gabriel Jacobson (seller listed as JCBSN LLC / "JCBSN Brand"), bundle `com.gabrieljacobson.biblescroll`, App Store id 6756558351.
- **Format confirmed:** it is a short-form, TikTok-style app. Scripture runs as a full-screen vertical feed through every book and chapter of the Bible, which you swipe up to move through. The listing frames it as replacing the "doomscrolling" habit with a scripture habit. [V] ([App Store listing](https://apps.apple.com/app/id6756558351); [faith.tools](https://faith.tools/app/scroll-the-bible); [learnofchrist.com review, Aug 2026](https://learnofchrist.com/resources/scroll-the-bible))
- **Platforms:** iPhone, plus Mac (macOS 14+) and Apple Vision Pro. **No Android version** as of Aug-Nov 2026. [V] ([learnofchrist.com](https://learnofchrist.com/resources/scroll-the-bible); [App Store AU](https://apps.apple.com/au/app/id6756558351))
- **Launch:** 17 Dec 2025. [V] ([Adapty paywall library](https://adapty.io/paywall-library/scroll-the-bible/); learnofchrist.com)
- **Developer background:** his first app, Bible Word Study, shipped in July 2025. A social post describes him as a solo developer in Oregon. [U] ([X post by @rdominguezibar, undated](https://x.com/rdominguezibar/status/2115466085419937857))

**Why this one:** it has the exact name, by far the largest rating count and chart rank, and the most coverage. Other candidates, with distinct developers: **Sown, "Scroll the Bible & Swipe"** (`com.janus.scroll`, the only Android match: one verse per screen over a painted scene, tap a verse for a plain-words explanation, free, no sign-up, no ads, 26 editions, updated 17 Oct 2026, [Play](https://play.google.com/store/apps/details?id=com.janus.scroll)); HolyScroller; Holy Scroll; Bible Scroll; SCRL: Bible Scroll; VerseScroll. **Open question Q-CR1:** confirm with the founder. If they saw it on an Android phone in India, they may mean Sown.

## 2. Scroll The Bible: performance

| Metric | Value | Source and date | Tag |
|---|---|---|---|
| Play Store installs / rating | **Not applicable: no Android app** | learnofchrist.com, Aug 2026 | [V] |
| App Store rating | 4.8 from ~4,900 ratings (Aug 2026); 4.81 from 13.0K (later); 4.8 from 18,091 (latest seen). The listing itself claims 4.9 | [learnofchrist.com, Aug 2026](https://learnofchrist.com/resources/scroll-the-bible); [Bitrise App Navigator, accessed Nov 2026](https://bitrise.io/resources/tools/app-navigator/apps/ios/com.gabrieljacobson.biblescroll); [Adapty, accessed Nov 2026](https://adapty.io/paywall-library/scroll-the-bible/) | [V] for the ~4.8 rating; counts rising |
| Ranking | #2 Top Free in Books (US) | Adapty, accessed Nov 2026 | [S] |
| "Highest-ranked Bible app on the App Store" | Claimed as of 29 Aug 2026 | JCBSN press page, via [psalmo.app review](https://psalmo.app/blog/bible-scroll-app-review) | [S] self-reported |
| Downloads | 15,000+ per week after paid ads began in Jul 2026; trackers estimate 200K-450K per month | psalmo.app (2026); [Adapty](https://adapty.io/paywall-library/scroll-the-bible/); [Screensdesign](https://screensdesign.com/apps/scroll-the-bible/); [The App Launchpad](https://theapplaunchpad.com/app-store-tracker/6756558351) | [U] estimates conflict |
| Revenue | Estimates of US$45K, $750K and $2M per month | Screensdesign; Adapty; X post | [U] spread is 40x; do not use |
| Funding | None found; appears bootstrapped | No source found | [U] |
| Press | **No independent news coverage found**, only app-review blogs, tracker pages, an X post and a Hacker News thread ([HN](https://news.ycombinator.com/item?id=50367367), not read) | searches 22 Nov 2026 | n/a |

**Core loop and features** (from the listing and reviews):
- **Feed:** a full-screen vertical scroll, verse by verse, in Basic and Advanced modes. [V]
- **Content:** KJV bundled; other translations loaded through API.Bible. [S]
- **AI:** "AI Bible Study Features" are sent to OpenAI's API, and the privacy policy warns that output may be inaccurate. [S] (learnofchrist.com, faith.tools)
- **Widgets:** lock-screen and home-screen verse widgets were added in a recent update. [S] (App Store release notes)
- **Account:** none required. [S]
- **Monetization:** free scrolling, with a premium subscription for study features: US$4.99-7.99 a month, US$29.99-49.99 a year, varying by country. [V]
- **Growth:** organic and App Store search first, paid ads only from Jul 2026. [S]
- **Streaks and share images:** not confirmed in any source. [U]

**What users praise:** it is "smooth and clean", and it replaces doomscrolling with Scripture (reviews quoted on the listing, chosen by the developer). The developer replies to App Store reviews personally, often within a day. [S] (faith.tools)

**What users complain about:** hitting the **paywall early** is the most common complaint. [S] (faith.tools) The AI accuracy risk is flagged by reviewers, not by users. No other complaint themes could be verified.

## 3. YouVersion in *Hooked* (Chapter 7), summarised

Nir Eyal's case study (*Hooked*, 2014) argues that YouVersion turned an old, long, hard book into a daily habit by applying the Hook loop.

- **Small daily portions.** Reading plans split Scripture into short daily readings with a clear "today". This lowers the effort of the Action and gives a reason to come back tomorrow. A wide catalogue of plans by topic and length lets people pick one that suits their need.
- **Daily triggers.** The Verse of the Day and plan reminders arrive as notifications. Eyal notes that the team tested the content and timing of these messages. Over time the habit attaches to an internal trigger, a morning routine or a moment of need, and the notification is no longer needed.
- **Ease of access.** The Bible is on the phone people already carry. Audio lets you listen when reading is hard or you are on the move, and offline use works without data. Users can "read" in more situations.
- **The icon itself.** Having the Bible App on the home screen works as a constant, low-key reminder that you can open it now.
- **Variable rewards.** Each day brings a new verse and a new reading. Eyal ties the reward to the "hunt" for meaningful, personally relevant content, with some days landing hard. Sharing verses adds a social (tribe) reward.
- **Investment.** Joining a plan, highlighting, writing notes, bookmarking and building a reading history all store value in the app. This makes leaving costly and makes the next trigger more relevant.
- **Social.** Sharing verses and plan progress with friends and followers spreads the app and adds accountability.
- **Lesson for others:** the habit, more than the features, kept users. The book reports that the app grew mainly through word of mouth.

*(This is a paraphrase from my reading of the chapter, not quotes, with no page citations. Figures the book gives for that time, around 100M installs, are 2013-14 data and are superseded by the numbers in Section 4.)*

## 4. YouVersion: current performance

| Metric | Value | Source and date | Tag |
|---|---|---|---|
| Installs | **1 billion** across the YouVersion family of apps, celebrated at the "Beyond a Billion" event on 17 Nov 2025. 500M took 13 years (2021); the next 500M took 4 years | [Fox News, Nov 2025](https://www.foxnews.com/media/bible-app-shatters-milestone-one-billion-downloads-faith-revival-surges-worldwide); [CBN, Nov 2025](https://cbn.com/news/us/one-billion-reasons-rejoice-youversion-celebrates-massive-milestone-gods-word-everywhere); [Religion Unplugged, 10 Nov 2021](https://religionunplugged.com/news/2021/11/10/youversion-app-reaches-500-million) | [V] |
| Growth | Installs +12% YoY, daily usage +18% YoY (2025); about 160M new installs in 2026 | Nov 2025 coverage above; 2026 figure from one source | [V] / [U] |
| Daily users | 18.95M on Easter Sunday 2025; >19M on the first Sunday of Nov 2025 (record); 18.5M per day on average in 2026, +13% vs 2025 | [Christianity.com](https://www.christianity.com/wiki/current-events/youversion-reports-record-bible-use-as-engagement-rises-worldwide.html); [PR Newswire, Dec 2025](https://www.prnewswire.com/news-releases/youversion-announces-2025-verse-of-the-year-as-bible-engagement-reaches-new-heights-globally-302632694.html); [YouVersion release via Webull, 2026, exact date not confirmed](https://www.webull.com/news/15701196259132416) | [V] / [S] |
| DAU/MAU | **Not published.** No MAU figure found | n/a | n/a |
| Plans | >3M started year-long plans on 1 Jan (+18% vs 2024); 2.6M joined the 30-day challenge in the first Global Bible Month (Nov 2025) | PR Newswire, Dec 2025 | [S] |
| Languages and versions | 3,753 versions in 2,404 languages (YouVersion site); "3,500+ versions in 2,300+ languages" (App Store); UI in 100+ languages | [bible.com/languages, accessed Nov 2026](https://www.bible.com/bn/languages?page=4); [App Store](https://apps.apple.com/us/app/-/id282935706) | [V] |
| Google Play | 100M+ install band; 4.94 from ~8.5M ratings | [AppBrain, accessed Nov 2026](https://www.appbrain.com/app/youversion-bible-app-audio/com.sirma.mobile.bible.android) | [S] |
| App Store | 4.9; "downloaded over 700M times" (all platforms) | [App Store listing](https://apps.apple.com/us/app/-/id282935706) | [S] |

**Recent features:**
- **Streaks**, shown on the home feed with mini-celebrations at milestones; a Streaks home-screen widget (v9.32, 6 Nov 2023). [S] (App Store release notes)
- **Perfect Weeks.** YouVersion said DAU rose more than 30% after it added Streaks and Perfect Weeks. [U] The date is unclear; the statement is linked to the app's 10th-anniversary messaging, likely 2018.
- **Daily Refresh:** "continue cards" chain Verse of the Day, then Guided Scripture, then Guided Prayer into one short flow (v9.33, 29 Nov 2023). [S]
- **Verse Images:** shareable images with a quick list of target apps. [S]
- **Guided Prayer:** step-by-step prayer modelled on the Lord's Prayer ([bible.com/prayer](https://bible.com/prayer)). [S] Launch date not found.
- **Bible Lens:** a photo-to-verse app. [U]
- **Badges:** not found in current sources.
- **Bible App for Kids** (with OneHope, launched 2013): 100M installs by May 2023, 69 languages including Hindi and Bengali. ([K-LOVE, May 2023](https://www.klove.com/news/faith/bible-app-for-kids-hits-100m-installs-worldwide--families-learn-the-bible-together-42328)) [V]
- **Bible App Lite** (Oct 2022), built for devices and data plans with tight limits. [S]

**India and Hindi presence** ([K-LOVE, Dec 2023](https://klove.com/news/faith/2023-verse-of-the-year-spotlights-widespread-search-for-peace-47775); [Evangelical Focus, 2023](https://evangelicalfocus.com/culture/24887/bible-installs-increased-by-over-100-million-devices-in-2023)):
- India was one of the fastest-growing regions in 2023, with installs +53% YoY. YouVersion credits this partly to Bible App Lite. [S]
- Users in India engaged with 700+ versions in 350+ languages. [S]
- Bible App for Kids daily use in India rose 131%. [S]
- An earlier year shows India downloads +228%. [U] The year is not stated.
- Over 80% of all installs are outside the US, with India called out. [S]
- No count of Hindi-speaking users is published.
- **Implication:** the biggest scripture app proves that Indian, low-end, Lite-first demand exists, but it serves Christians. No Hindu-scripture app holds this position (supports BRD Section 3, "why now").

---

## 5. What we take for our app

Ranked by expected impact on the north star (Weekly Devotional Days) and D30, discounted by build effort. All ideas are zero-cash. "Changes FR-xx" means the requirement needs an edit if the Senior PM accepts the idea.

| # | Idea | Seen in | How it adapts for older Hindu devotees in India | Zero-cost? | Phase | Fit with BRD v0.3 |
|---|---|---|---|---|---|---|
| 1 | **"Aaj ki Sadhana" chained daily flow:** one flow with continue cards, QOTD → today's lesson → 1 mala → Share | YouVersion (Daily Refresh continue cards) | One big "Shuru karein" button on Home. Each step ends with a large card naming the next one, so the user never hunts through tabs. It mirrors the order of a real morning puja. Any step can be skipped; the streak counts as now | Yes | **MVP** | Changes **FR-HOME-02** (Today card becomes a sequence) and **FR-LES-07** (Next goes to Jap, not the path). New event `sadhana_step_completed{step}` |
| 2 | **Suprabhat-ready verse image**, the key share asset: a choice of 3 backgrounds and an optional greeting band ("Suprabhat · Jai Shri Krishna") | YouVersion (Verse Images); Sown (verse on painted scene) | It matches the existing morning-forward ritual exactly. The greeting line makes the card fit as a good-morning post, so it can replace generic forwards. Install link stays on the image | Yes (in-house or CC0 art, D-14) | **MVP** | Already in **FR-SHR-01**; changes it to add background choice and greeting toggle. Event `share_card_variant` for A/B |
| 3 | **Weekly forgiveness: "Poorn Saptah" (5 of 7 days)** next to the daily streak | YouVersion (Perfect Weeks; claimed +30% DAU, [U]) | Older users fall ill, travel and observe fasts; a hard reset to 0 shames them. A weekly goal of 5 days keeps the reward without the punishment. Shown as 7 diyas | Yes | **MVP** | Changes the **streak rules in 9.3** and **FR-HOME-01**; partly replaces the 1.1 streak freeze. Guardrail fit (Section 7) |
| 4 | **Home-screen widget for today's shloka**, tap to open today's step | Scroll The Bible (lock and home widgets); YouVersion (Streak widget); *Hooked* (the icon as a trigger) | A large Devanagari widget makes the phone's home screen the daily trigger, with no push needed and no push fatigue. Text only, light and dark | Yes (Glance/AppWidget, on-device) | **Pull into MVP if capacity allows; else first in 1.1** | Widget is listed in **6.2 (1.1)**; propose a priority change. Event `widget_tap` |
| 5 | **"Bhav" line: one plain-Hindi sentence** under the meaning on every QOTD and lesson shloka | Sown (tap for plain-words explanation); YouVersion devotionals | Formal Hindi meanings are hard for many readers. One human-written line ("Do your duty; leave the result to God") is what gets forwarded and remembered. **Written and advisor-reviewed, never AI-generated at runtime** | Yes (founder and advisor time) | **MVP** for the ~40 Essentials shlokas; rest in 1.1 | Changes **FR-HOME-05** and **FR-LES-02**; new content field `bhav_hi` in **FR-CMS** with a review flag |
| 6 | **Bounded swipe mode: "Shlok Darshan", 5 cards a day, then stop** | Scroll The Bible / Sown (vertical verse feed) | It borrows the swipe gesture people know from WhatsApp Status and Reels, but the deck is finite. Recitation auto-plays per card, and the deck ends with "Aaj ka darshan poora" plus Share. No infinite scroll (see Section 6) | Yes (reuses Reader data and audio) | **1.1** | New; extends **FR-BOOK** (Reader). Must not count for the streak unless all 5 cards are heard |
| 7 | **Festival challenge: "Gita Jayanti 18-din"** (one chapter-theme per day), plus "Shloka of the Year" | YouVersion (Global Bible Month 30-day challenge; Verse of the Year) | Tie it to Gita Jayanti (Margashirsha Shukla Ekadashi) and Navratri. Announce it in family groups with a share card. "Most-shared shloka of the year" works as end-of-year PR content | Yes | **1.1** | Fits 1.1 sankalps (6.2); dates need the panchang source (**FR-NOT-06**). New |
| 8 | **Guided Sandhya, 3 minutes:** breath and dhyan → listen to 1 shloka → 11 or 108 jap → short sankalp line | YouVersion (Guided Prayer) | Many older users know what to recite but want calm structure. A fixed, offline, audio-led sequence fits evening sandhya and the Tue/Sat Chalisa nudge | Yes (TTS plus own recordings) | **1.1** | New; composes **FR-AUD**, **FR-JAP**; could be a target for **FR-NOT-04** |
| 9 | **Lite-first discipline as a launch gate** | YouVersion (Bible App Lite drove India growth) | Treat APK size, cold start and offline as product features for the ₹8-12k phone, and publish a "works without internet" badge on the Play listing | Yes | **MVP** | **Already in** (NFRs, design centre in Section 5); add a Play listing copy item. No FR change |
| 10 | **Founder replies to every Play review within 48 h**, in Hindi or English | Scroll The Bible (developer replies within a day) | For this audience a personal "Jai Shri Krishna, thank you, fixed in the next update" builds trust, and it lifts ratings and store conversion at zero cost | Yes | **MVP (ops)** | New ops item for the launch checklist (Section 19); no FR |
| 11 | **"Instead of" positioning:** "Send the Gita, not just good morning" | Scroll The Bible ("replace doomscrolling") | We reframe an existing habit instead of fighting it. The Play listing line and screenshots show a QOTD card inside a family chat | Yes | **MVP (store listing)** | New marketing item; no FR |
| 12 | **Family sankalp together** (two or more relatives on the same 21-day plan via a WhatsApp invite link; see each other's "done today" ticks only) | YouVersion (Plans with Friends, friends' progress in the challenge) | Accountability between mother and daughter, or within a satsang group. No public profiles, no feed, opt-in only | Yes (Firestore, inside Spark limits; to verify) | **Phase 2 (Parivar)** | Already scheduled as **Parivar** (6.3); confirms the household-ready data model. No change now |

**Recommended MVP additions for Senior PM sign-off:** #1, #2 (edit), #3, #5. Each is small, needs no new infrastructure, and strengthens the Trigger → Action → Reward steps already in BRD Section 7. #4 is the one debatable scope pull.

## 6. What NOT to copy

1. **Infinite vertical feed.** Scroll The Bible's main mechanic is unbounded scrolling. For 60+ users it causes eye strain, and it gives no "done" moment, so no Self reward. It is also attention-economy design, which breaks our ethics guardrail (Section 7). Shlokas out of context also lose meaning. Take the gesture only, with a finite deck (#6).
2. **Early paywall and subscriptions** (US$29.99-49.99 a year). This is its most common complaint, and paid features are out of scope (6.5). Our audience is price-sensitive and distrusts payment for religious content.
3. **Runtime generative AI explanations** (Scroll The Bible sends study requests to OpenAI). Wrong or sectarian commentary on the Gita is a reputational and religious risk. The output is not licence-traceable (F-19), and the API costs money. Use human-written, advisor-reviewed lines only (#5).
4. **Paid ad-led growth.** Scroll The Bible's step change came after paid ads in Jul 2026. That is incompatible with the ₹10,000 ceiling. Our channel is WhatsApp, not ads.
5. **YouVersion's breadth and public social layer.** Thousands of versions, a public friends feed, and visible activity or comments are not right for us. Breadth would dilute the "one obvious next step" principle, and public social features bring moderation load and privacy (DPDP) risk. UGC and forums are out of scope (6.5). Keep sharing outbound to WhatsApp only.

## 7. Open questions and assumptions

- **Q-CR1:** Did the founder mean Scroll The Bible (iOS, JCBSN) or Sown (Android)? It affects which UX we benchmark hands-on.
- **Q-CR2:** Can someone with an iPhone spend 30 minutes in Scroll The Bible to confirm streaks, share images and paywall placement? All three are unverified.
- **A-CR1:** The YouVersion +30% DAU from Perfect Weeks is a company claim of uncertain date. Treat #3 as a hypothesis and measure it in beta (event `perfect_week_achieved`, D30 by cohort).
- **A-CR2:** Store numbers here come from search snippets, not live store pages, because page fetches were blocked. Re-check them before quoting in any external deck.
