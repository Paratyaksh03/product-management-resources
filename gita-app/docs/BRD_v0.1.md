# Business Requirements Document: "Gita App" (working title)

## 0. Document control

| Field | Value |
|---|---|
| Document | Business Requirements Document (BRD) |
| Product | Gita App (working title): a devotional learning and habit app for Hindu scriptures |
| Version | v0.1 (first draft) |
| Status | Draft, for Senior PM review and founder sign-off |
| Author | APM |
| Reviewers | Senior PM, Founder, Engineering Lead, Design Lead |
| Date | 9 Nov 2026 |
| Related docs (to follow) | PRD per module, content style guide, analytics tracking plan, design system |

**Change log**

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-09 | APM | First complete draft from founder's 10 requirements |

**How to read this document.** Requirements are numbered `FR-<module>-<nn>`. Every founder requirement is traced in Section 21. Anything I had to interpret is listed under Assumptions (Section 18) with an ID (`A-nn`). Anything that needs a decision is listed under Open Questions (Section 19) with an ID (`Q-nn`).

---

## 1. Executive summary

Gita App is a free B2C mobile app (Android and iOS) that helps Hindi-speaking and English-speaking Hindus build a daily habit of reading and understanding scripture. It starts with the Shrimad Bhagavad Gita and grows to cover other widely read texts.

The core idea is to combine two proven patterns:

1. **YouVersion Bible App:** scripture split into short daily portions, a daily verse sent as a push notification, audio and easy access, and user investment through plans, streaks and highlights. Nir Eyal uses it as a case study in *Hooked* (Ch. 7).
2. **Duolingo:** a visible learning path with levels, small lessons, XP and streaks that make progress feel concrete.

Around this reading core sit three devotional utilities that give people a reason to open the app every day: a **Naam Jap counter** (mala of 108), a curated **Bhajan** section (embedded YouTube playlists), and an offline **Hanuman endless-runner mini game**. A **Store** for Rudraksha and puja materials is planned for Phase 2.

The app greets every user like a mentor with a Gita shloka in Sanskrit and Hindi. Users can start as guests, but guest progress is kept for only 7 days, which pushes people to sign in.

**MVP goal:** prove that people come back daily (D30 retention ≥ 10%, DAU/MAU ≥ 25%) and that guests convert to signed-in users (≥ 40% within 7 days).

---

## 2. Problem and opportunity

### 2.1 Problem
- Many Hindus own or revere the Gita, Ramayana or Ramcharitmanas but have **never read them end to end**. The texts are long, in Sanskrit or Awadhi, and often feel intimidating.
- Existing options fall into two groups. **Reference apps** (full text, little guidance, no habit loop) are complete but not engaging. **Video and social content** (short reels, discourses) is engaging but scattered, and it builds no progress or understanding over time.
- Daily devotional practice (jap, bhajan, reading) is spread across several apps: a counter app, YouTube, a PDF reader. Nothing ties them together into one routine.

### 2.2 Opportunity
- India has a very large Hindi- and English-literate smartphone audience, and devotional content performs strongly on YouTube and social media. The global diaspora (US, UK, Canada, UAE, Australia, Caribbean, Fiji, Mauritius) wants to pass traditions on to children who are more comfortable in English.
- YouVersion showed that a scripture app built around habit loops can reach hundreds of millions of installs. No Hindu-scripture app has clearly taken that position with a polished, gamified, habit-first experience.
- Low content cost: the Gita and most classical texts are in the public domain in the original language. Cost and risk sit mainly in *translations and commentary* (see Section 12).

---

## 3. Goals and success metrics

### 3.1 Business goals
- **G1:** Build a daily devotional reading habit (retention-led product).
- **G2:** Turn anonymous users into identified, signed-in users. This protects their progress and is needed for future commerce.
- **G3:** Build an engaged audience large enough to support a Store in Phase 2.

### 3.2 KPIs (MVP, measured 90 days after launch)
Targets are **hypotheses** to be revisited once we have baseline data (A-01).

| Metric | Definition | Target |
|---|---|---|
| D1 / D7 / D30 retention | % of new installs active on day N | ≥ 35% / ≥ 18% / ≥ 10% |
| DAU/MAU | Stickiness | ≥ 25% |
| Lesson completion rate | Lessons completed ÷ lessons started | ≥ 75% |
| Median active streak | Median current streak among WAU | ≥ 4 days |
| 7-day streak reach | % of new users who reach a 7-day streak within 30 days | ≥ 15% |
| Guest → signed-in conversion | % of guests who sign in within 7 days | ≥ 40% |
| Guest data expiry loss | % of guests whose data expires without sign-in | ≤ 50% (watch metric) |
| Push opt-in | % granting notification permission | ≥ 60% Android, ≥ 45% iOS |
| Daily-verse push CTR | Opens ÷ deliveries | ≥ 6% |
| Naam Jap adoption | % of WAU completing ≥ 1 mala per week | ≥ 20% |
| Crash-free sessions | | ≥ 99.5% |

**North-star metric (proposed):** *Weekly Devotional Days*, the average number of days per week on which a user completes at least one lesson **or** one mala. It captures the habit across modules better than DAU alone.

---

## 4. Target users and personas

| Persona | Profile | Needs | Key features |
|---|---|---|---|
| **P1: Ananya, 26, Bengaluru (young professional)** | English-first, understands Hindi, curious about the Gita after reels and podcasts | Short, modern, "life lessons" framing; fits a commute | Learning path, QOTD, streak, push |
| **P2: Ramesh ji, 58, Indore (devout householder)** | Hindi-first, reads Ramcharitmanas, does daily jap | Large text, Hindi meanings, jap counter, bhajans | Naam Jap, Bhajan, Ramcharitmanas, large fonts |
| **P3: Priya, 38, New Jersey (diaspora parent)** | English-first, wants her kids (8–12) to learn | English explanations, kid-friendly game, audio | Game, audio, English meanings, family use |
| **P4: Vikram, 19, Lucknow (student)** | Mobile gamer, likes Hanuman, competitive | Gamified, quick wins, game | Game, XP, levels, streaks |

**Segments:** India Tier 1–3 (primary; Android-heavy, mid-range devices, patchy data) and diaspora (secondary; iOS-heavy, English-first, higher future Store value).

**Note on minors:** P3's children and P4-age users mean the game will attract under-18s. That triggers DPDP Act obligations on children's data (Section 14.6).

---

## 5. Scope

### 5.1 MVP (Phase 1)
- Splash with mentor greeting (Gita shloka); sign-in or guest (7-day guest retention)
- Onboarding: choose book, daily goal, reminder time, notification permission
- Home dashboard: streak, learning path (levels), Quote of the Day
- Book selection showing 5 texts. **Full learning path at launch for the Bhagavad Gita and Hanuman Chalisa.** The other three show "Coming soon" with a notify-me option (A-02, Q-03)
- My Books: Current Reading (path + free reader) and Saved (bookmarks, highlights, notes)
- Naam Jap counter (mala of 108, daily target, history)
- Bhajan: founder-curated YouTube playlists (embedded player)
- Game: offline Hanuman endless runner (v1: jump, double-jump/cloud leap, strike)
- Push notifications: daily verse, streak reminder, guest-expiry warnings
- English UI; scripture in Sanskrit and Hindi, with an English meaning toggle
- Analytics, crash reporting, admin CMS for quotes, playlists and lesson content

### 5.2 Phase 1.1 (about 6–10 weeks after launch)
- Learning paths for Tulsidas Ramcharitmanas, Valmiki Ramayana (curated "essentials" path) and Garuda Purana
- Streak freeze, home-screen widget (verse of the day), shareable verse images
- Festival calendar triggers (Janmashtami, Gita Jayanti, Ram Navami, Hanuman Jayanti, Ekadashi)

### 5.3 Phase 2
- **Store:** Rudraksha, puja samagri, malas, books (Section 16)
- Audio recitation for all texts; offline audio packs
- Game: new worlds and characters (for example a Lanka world), leaderboards
- Social: share streaks, family groups, reading circles
- Srimad Bhagavatam path (long-form)

### 5.4 Out of scope (this BRD)
- **Separate Hindi-only app.** The founder plans it as a separate product. This BRD only requires that strings be externalised and content be stored per language so it can be reused (NFR-L-03).
- User-generated content, public comments, community forums
- Live streaming, astrology or kundli, priest booking
- Web app
- Ads (A-03)

---

## 6. Hook Model mapping

This section adapts the patterns Eyal describes for YouVersion to our context, in my own words. YouVersion's lessons, roughly: (1) break a huge text into small daily portions so the habit is easy, (2) use a daily verse notification as the external trigger and time it to existing routines, (3) remove friction with audio and instant access, (4) reward with variety (each day's verse is new), and (5) let users invest through plans, highlights, notes and streaks, which makes the app more valuable the longer they use it and loads the next trigger.

| Hook phase | Gita App mechanism | Requirement refs |
|---|---|---|
| **Trigger (external)** | Daily-verse push at the user's chosen time (default 6:30 AM local); streak-at-risk reminder in the evening; festival-day pushes; guest-expiry reminders; home widget (Phase 1.1) | FR-NOT-01..08 |
| **Trigger (internal)** | Target emotions: morning restlessness or seeking calm ("I need some direction today"), guilt at a broken routine, the urge to do jap at a fixed time, boredom (game). Over time the user should open the app by habit with no push needed | Onboarding copy, QOTD, Jap |
| **Action** (simplest behaviour in anticipation of reward) | One tap from push to that day's lesson, with no login wall. A lesson takes 3–5 minutes. Jap is one big button. Audio lets the user listen instead of read. The splash quote gives value within 2 seconds even if the user does nothing else | FR-SPL, FR-HOME, FR-LES, FR-JAP |
| **Variable reward: Tribe** | Phase 2 sharing and family circles; in MVP, shareable verse cards (1.1) and "X devotees completed this lesson today" social proof (Q-12) | FR-HOME-07 |
| **Variable reward: Hunt** | New shloka and new Quote of the Day each day; surprise "Krishna's insight" cards after some lessons; unexpected XP bonuses; new bhajan drops | FR-LES-08, FR-HOME-05 |
| **Variable reward: Self** | Completing a level, mala-completion feedback at 108, streak milestones (7, 21, 40, 108 days, all culturally resonant numbers), game high scores, mastery as quiz scores improve | FR-LES, FR-JAP, FR-GAME |
| **Investment** | Signing in (stored value), streak, XP and level progress, bookmarks, highlights, reflection notes, jap history, a chosen deity, a reminder time, saved bhajans. Each one raises the cost of leaving and personalises the next trigger (for example "Continue Chapter 2, Shloka 14" in tomorrow's push) | FR-AUTH, FR-BOOK, FR-JAP-07 |

**Ethics guardrail (Eyal's "manipulation matrix"):** we are building something we would use ourselves and that improves users' lives, so we are a "facilitator". Concretely: no dark patterns, at most 2 pushes per day, a streak freeze rather than shame, no paid shortcuts to devotion, and guest-expiry messaging that is honest rather than alarming.

---

## 7. Information architecture and navigation

### 7.1 Bottom navigation (per founder)

| Tab | Icon idea | Contents |
|---|---|---|
| **Home** | Diya / lotus | Streak, learning path, Quote of the Day, continue card |
| **Naam Jap** | Mala beads | Counter, deity selection, targets, history |
| **My Books** | Open book | Sub-tabs: **Current Reading** and **Saved** |
| **Bhajan** | Music note / manjira | Curated playlists |
| **Game** | Gada (mace) | Hanuman runner |

Profile, settings, sign-in and book switching are reached from an avatar or gear icon in the Home header.

### 7.2 Conflict: "Quote of the Day" as a bottom tab
The founder at one point mentioned Quote of the Day (QOTD) as a bottom-nav option, but it is also specified as a card on Home.

**Recommendation:** keep QOTD **on Home only** and do not make it a 6th tab, because:
- Platform guidance and common practice cap bottom navigation at 5 items. Six crowds the bar on small Android screens.
- A tab for a single card is low-value. Users would see it once and leave, which wastes prime space.
- Duplicating it splits engagement analytics and dilutes the Home tab as the daily landing spot (the "Action" step of the hook).
- Alternatives that keep the quote prominent: (a) the QOTD card on Home opens a full-screen **Quote view** with share, save and audio, (b) the daily-verse push deep-links to that view, (c) a home-screen widget (Phase 1.1).

Decision needed: **Q-01**.

### 7.3 Screen map (MVP)
```
Splash (mentor quote) → Auth choice (Sign in | Continue as guest)
  → Onboarding: Choose book → Daily goal → Reminder time → Notification permission
  → Home
      ├─ Streak detail (calendar)
      ├─ Learning path → Lesson player → Lesson complete
      ├─ Quote of the Day → Quote view (share/save)
      ├─ Profile & Settings (account, language toggle, reminders, delete data)
      └─ Book switcher
  Naam Jap → Deity picker / Target setter / History
  My Books → Current Reading (path / Reader: chapter → verse) | Saved (bookmarks, highlights, notes)
  Bhajan → Playlist → Video player
  Game → Play / High scores / How to play
```

---

## 8. Functional requirements

Priority: **M** = Must (MVP), **S** = Should (MVP if capacity allows), **C** = Could (later).

### 8.1 Splash and authentication (FR-SPL, FR-AUTH)

| ID | Requirement | Pri |
|---|---|---|
| FR-SPL-01 | On every cold start, show a splash with a mentor-style greeting and a Gita shloka: Sanskrit original in Devanagari plus Hindi meaning, attributed to "श्रीकृष्ण (भगवद्गीता 2.47)" or similar | M |
| FR-SPL-02 | Quotes come from a CMS-curated pool (at least 60 at launch) and rotate so a user does not see a repeat within 30 days | M |
| FR-SPL-03 | Greeting line adapts to time of day and name, for example "सुप्रभात, Ananya", "Welcome back, Ramesh ji" | S |
| FR-SPL-04 | Splash stays visible at least 2.5 s for new users. Returning users can tap to skip after 1 s (A-04) | M |
| FR-SPL-05 | Optional English meaning behind a "Show meaning in English" toggle (default off on splash) | S |
| FR-AUTH-01 | New users see the auth choice: **Continue with Google**, **Continue with Apple** (iOS, required when other social logins are offered), **Phone number (OTP)**, and **Continue as guest** | M |
| FR-AUTH-02 | The guest option shows a clear notice *before* the user commits: "As a guest, your progress is saved on this phone for 7 days only. After 7 days it will be deleted unless you sign in." | M |
| FR-AUTH-03 | Guests see a persistent, dismissible-per-session banner on Home showing days remaining ("5 days left to save your progress. Sign in") | M |
| FR-AUTH-04 | When a guest signs in, all local progress (streak, XP, path, bookmarks, jap history, settings) merges into the account with no loss | M |
| FR-AUTH-05 | At guest expiry (see Section 11), local progress is wiped and the user sees an explanation screen with the option to sign in and start fresh | M |
| FR-AUTH-06 | Signed-in users can sign out, and can delete their account and data from Settings (DPDP / Apple requirement) | M |

**Acceptance criteria (sample)**
- *Given* a new user taps "Continue as guest", *when* the confirmation sheet appears, *then* it states the 7-day limit in plain English (and Hindi) and offers "Sign in instead" as the primary button.
- *Given* a guest on day 3 with a 3-day streak and 5 bookmarks, *when* they sign in with Google, *then* streak = 3, bookmarks = 5, and the guest banner disappears.
- *Given* the device is offline on splash, *then* a cached quote is shown and the app does not block.

### 8.2 Onboarding (FR-ONB)

| ID | Requirement | Pri |
|---|---|---|
| FR-ONB-01 | Choose a book (Section 8.4 list). The Gita is preselected and recommended | M |
| FR-ONB-02 | Choose a daily goal: Casual (1 lesson/day, about 3 min), Regular (2 lessons), Serious (3 lessons). Changeable later | M |
| FR-ONB-03 | Choose a reminder time (presets: Sunrise 6:30, Morning 8:00, Lunch 13:00, Evening 19:00, custom) | M |
| FR-ONB-04 | Explain the value before asking for notification permission (pre-permission screen), then show the OS prompt | M |
| FR-ONB-05 | Onboarding takes at most 4 screens and can be skipped (defaults: Gita, Casual, 6:30) | M |

### 8.3 Home dashboard (FR-HOME)

| ID | Requirement | Pri |
|---|---|---|
| FR-HOME-01 | Header: greeting, avatar/settings, **streak counter** (flame or diya icon plus days). Tapping it opens a streak calendar | M |
| FR-HOME-02 | **Continue card:** "Continue: Level 2 · Lesson 3, Shlokas 2.11–2.13". One tap starts the lesson | M |
| FR-HOME-03 | **Learning path:** vertical, winding Duolingo-style path of lesson nodes grouped by Level, showing locked, available, completed and checkpoint states (Section 9) | M |
| FR-HOME-04 | **Daily goal ring** shows progress toward today's goal and XP earned today | M |
| FR-HOME-05 | **Quote of the Day card:** shloka (Sanskrit + Hindi), reference, actions for Save, Share (1.1) and Listen (if audio exists). Tapping opens the full Quote view | M |
| FR-HOME-06 | Guest banner (FR-AUTH-03) | M |
| FR-HOME-07 | Small Naam Jap summary ("Today: 2/5 malas") linking to the Jap tab | S |
| FR-HOME-08 | Book switcher in the path header when the user has more than one book in progress | S |

**Streak rules**
- A **learning streak day** = at least one lesson completed between 00:00 and 23:59 device-local time (A-05, Q-04).
- Missing a day resets the streak to 0, unless a streak freeze is available (Phase 1.1: 1 freeze earned per 7-day streak, maximum 2 held).
- Milestones at 3, 7, 21, 40 (as in a 40-day vrat/anushthan), 108 and 365 days trigger a celebration screen.
- Time-zone changes: streak calculation uses the device's time zone at the moment the lesson is completed, and is never reduced by travel.

**Acceptance criteria (sample)**
- *Given* the user completed a lesson yesterday and none today, *when* they open Home after 20:00, *then* the streak icon shows an "at risk" state.
- *Given* the user completes their first lesson today, *then* the streak increments with an animation and the daily-goal ring updates within 500 ms.

### 8.4 Book and text selection (FR-BOOK)

**Texts offered**

| # | Text | Why include | Path size (est.) | MVP status |
|---|---|---|---|---|
| 1 | **Shrimad Bhagavad Gita** | Core text, 700 shlokas, universally known, open data sources exist | 18 levels, about 190 lessons | Full |
| 2 | **Valmiki Ramayana** | Foundational epic, about 24,000 shlokas. Too long for a full path, so start with a curated "Essentials" path (key sargas per Kanda) | 7 levels (Kandas), about 120 lessons | Coming soon (1.1) |
| 3 | **Tulsidas Ramcharitmanas** | Most-read text in the Hindi belt, recited daily, Awadhi | 7 levels (Kands), about 150 lessons (dohas/chaupais) | Coming soon (1.1) |
| 4 | **Garuda Purana** | Widely read, especially during the 13 days of mourning. Needs sensitive framing (death, afterlife, karmic consequences) | Preta Khanda focus, about 6 levels | Coming soon (1.1) |
| 5 | **Hanuman Chalisa** (proposed) | See justification below | 1 level, about 10 lessons + "recite along" mode | Full |

**Justification for the 5th text: Hanuman Chalisa.** Compared with Srimad Bhagavatam and Sundar Kand:
- **Reach:** probably the single most recited Hindu devotional text. Millions recite it daily, and many know it by heart, so the familiarity lowers the barrier to starting.
- **Habit fit:** 40 chaupais plus dohas, recitable in about 7–10 minutes, which suits a daily ritual and a quick first "level complete" win.
- **Product synergy:** it reinforces the Hanuman game character and Tuesday/Saturday devotional routines (push triggers).
- **Licensing:** Tulsidas's 16th-century original is in the public domain. Only the translations need care.
- **Sundar Kand** is already a section of Ramcharitmanas (text 3), so it would duplicate content. It can be offered as a featured sub-path inside Ramcharitmanas.
- **Srimad Bhagavatam** (about 18,000 verses) is highly regarded but heavy for a habit MVP. Recommended for Phase 2 (Q-02).

| ID | Requirement | Pri |
|---|---|---|
| FR-BOOK-01 | The Book Library screen lists the 5 texts with cover art, a one-line description, language(s), length and estimated days to finish at the user's daily goal | M |
| FR-BOOK-02 | Texts without content show a "Coming soon" tag and a **Notify me** toggle (captured as interest, which also tells us which text to prioritise) | M |
| FR-BOOK-03 | A user can have several books in progress. Exactly one is the **active** book shown on Home | M |
| FR-BOOK-04 | Switching the active book keeps progress in every book | M |
| FR-BOOK-05 | **My Books › Current Reading:** list of in-progress books with % complete, plus a **Reader** mode for free reading by chapter and verse (outside the path) | M |
| FR-BOOK-06 | Reader shows Sanskrit/Awadhi original, IAST transliteration (toggle), Hindi meaning, English meaning (toggle) and audio where available | M |
| FR-BOOK-07 | Long-press a verse to **Bookmark**, **Highlight** (4 colours) or **Add note** | M |
| FR-BOOK-08 | **My Books › Saved:** bookmarks, highlights and notes, filterable by book and type, each opening the verse in context | M |
| FR-BOOK-09 | Font size control (5 steps) applies to scripture text separately from UI text | M |
| FR-BOOK-10 | Free reading in Reader does **not** award path XP or streak (prevents scrolling to farm XP), but it does count toward the "Weekly Devotional Days" metric (Q-05) | S |

### 8.5 Lesson player (FR-LES)

| ID | Requirement | Pri |
|---|---|---|
| FR-LES-01 | A lesson consists of: (1) a context card, (2) 2–5 shloka cards, (3) a key-insight card, (4) a reflection prompt, (5) 2–3 quiz questions, (6) a completion screen | M |
| FR-LES-02 | Shloka card: original text, transliteration toggle, word-by-word meaning (expandable; Gita only in MVP), Hindi meaning, English meaning toggle, audio play button | M |
| FR-LES-03 | Quiz types: multiple choice (meaning), match the word, fill the missing word in a shloka, "who said this to whom". Feedback is immediate | M |
| FR-LES-04 | Reflection prompt (for example "Where in your life are you attached to results?") with optional free-text journaling, saved privately to Notes | S |
| FR-LES-05 | Lessons are resumable. Leaving mid-lesson saves position | M |
| FR-LES-06 | Lessons work fully offline once downloaded (current level plus the next level pre-cached) | M |
| FR-LES-07 | Completion screen: XP earned, streak update, goal ring, "Next lesson" CTA, and bookmark-a-verse prompt | M |
| FR-LES-08 | Variable reward: about 1 in 4 lessons ends with a surprise card (story behind the verse, a commentary snippet, a bonus XP chest) | S |
| FR-LES-09 | Wrong answers never block completion. The user can retry, and the lesson completes once all cards are seen (devotion, not exams) | M |

### 8.6 Naam Jap (FR-JAP)

| ID | Requirement | Pri |
|---|---|---|
| FR-JAP-01 | Full-screen counter with a large circular tap target (at least 60% of screen width) showing the chosen name/mantra in Devanagari, the current count and the mala count | M |
| FR-JAP-02 | Deity/mantra picker: राम, राधे राधे, कृष्ण, हरे कृष्ण महामंत्र, ॐ नमः शिवाय, जय हनुमान / श्री हनुमते नमः, ॐ गं गणपतये नमः, जय माता दी, ॐ नमो भगवते वासुदेवाय, plus **Custom** (free text, up to 60 characters) | M |
| FR-JAP-03 | Each tap = +1, with light haptic feedback. Taps closer together than 120 ms are ignored (debounce against double-counting) | M |
| FR-JAP-04 | At 108, a mala completes: distinct haptic, optional bell/chime sound, bead animation; mala count +1; counter resets to 0 | M |
| FR-JAP-05 | Daily target in malas (1, 3, 5, 11, 16, 21, custom), with a progress ring | M |
| FR-JAP-06 | Option to keep the screen awake while on the Jap screen; minimal "dim mode" for long sessions | M |
| FR-JAP-07 | History: daily totals per mantra, calendar heatmap, lifetime total, separate jap streak | M |
| FR-JAP-08 | Undo the last tap (-1); reset the current mala, with confirmation | M |
| FR-JAP-09 | Works fully offline. Counts persist immediately (survive app kill) | M |
| FR-JAP-10 | Hardware volume-button counting (Android) and a hands-free "speech counting" mode | C |

**Acceptance:** *Given* a count of 107, *when* the user taps once, *then* malas = n+1, count = 0, the completion feedback plays, and the history row for today increments by 108.

### 8.7 Bhajan (FR-BHJ)

| ID | Requirement | Pri |
|---|---|---|
| FR-BHJ-01 | The Bhajan tab lists founder-curated playlists (for example "Morning Aarti", "Krishna Bhajans", "Hanuman Chalisa versions", "Shiv Bhajans", "Calm Instrumental") with cover art | M |
| FR-BHJ-02 | Playlists are managed in the admin CMS as ordered lists of YouTube video IDs plus title, artist and duration. Content updates need no app release | M |
| FR-BHJ-03 | Videos play in the **official YouTube embedded player** (IFrame Player / YouTube Player API) with YouTube branding intact | M |
| FR-BHJ-04 | The app checks video availability. Unavailable, private or non-embeddable videos are hidden for users and flagged in the CMS | M |
| FR-BHJ-05 | Users can heart a video to save it to "My Bhajans" (in-app list of IDs) | S |
| FR-BHJ-06 | "Open in YouTube" link on every video | M |

**YouTube terms constraints (must comply):**
- No background or screen-off playback, audio-only extraction, downloading or offline caching of YouTube content via the embed. Users will probably ask for background play; we cannot offer it for YouTube content (risk R-05).
- Do not overlay, obscure or modify the player, and do not block YouTube ads.
- YouTube Data API usage (titles, thumbnails) is subject to quota and to the API Services Terms, including data refresh and deletion rules. Cache metadata only within the allowed limits.
- The founder uses **vidIQ for research only** (finding popular, high-quality, embeddable videos). vidIQ is not part of the app's runtime.
- Prefer channels that own their content (official label or temple channels) to reduce takedown churn.

### 8.8 Game: Hanuman endless runner (FR-GAME)

**Concept (working name "Pavan Putra Run"):** an original, side-scrolling endless runner. Hanuman runs across a stylised landscape (forest → coast → sky → Lanka in later updates). The player taps to jump over rocks and roots, double-taps for a high leap onto clouds (a nod to Hanuman's flight), and swipes or taps a second button to **strike with the gada**, defeating generic rakshasa enemies. Collect "Ram Naam" tokens for score. Speed increases over time. All art, characters, sounds and code are **original**: no assets, sprites, physics tuning or level layout copied from Chrome's dinosaur game or any other title.

| ID | Requirement | Pri |
|---|---|---|
| FR-GAME-01 | Fully playable offline, including first launch after install (assets bundled) | M |
| FR-GAME-02 | Controls: tap = jump, double-tap = cloud leap, swipe-right or a strike button = gada strike. One-thumb playable | M |
| FR-GAME-03 | Obstacles: rocks, fallen trees, gaps. Platforms: clouds. Enemies: 2–3 generic rakshasa types that must be struck or avoided | M |
| FR-GAME-04 | Score = distance + tokens + enemies defeated. Local high score; signed-in high score synced | M |
| FR-GAME-05 | Session end shown respectfully: Hanuman pauses or bows and the screen reads "विश्राम (Rest)". No depiction of Hanuman being hurt, killed or humiliated | M |
| FR-GAME-06 | End screen shows a short Hanuman Chalisa line (variable reward plus a nudge back to reading) and "Play again" | S |
| FR-GAME-07 | Runs at 60 fps on mid-range Android (for example 3–4 GB RAM devices from 2021); game assets ≤ 8 MB | M |
| FR-GAME-08 | Optional daily-lesson tie-in: completing today's lesson unlocks a cosmetic (for example a saffron trail) for that day. The game is **never** locked behind lessons (Q-07) | S |
| FR-GAME-09 | No in-game purchases, ads or chat in MVP (child safety and DPDP) | M |

---

## 9. Learning path and level design

### 9.1 Structure
```
Book → Level (≈ chapter/kand) → Lesson (2–5 verses) → Cards
                     └── Checkpoint (end-of-level review)
```

| Concept | Definition (Bhagavad Gita) |
|---|---|
| **Level** | One Adhyaya (chapter). Level 1 = Arjuna Vishada Yoga (47 shlokas) … Level 18 = Moksha Sannyasa Yoga (78 shlokas). Each level has a name, a theme ("The crisis", "The path of action") and an illustration |
| **Unit** | Optional grouping inside long levels (for example chapter 2 split into Units 2A and 2B of about 36 shlokas each) so no level feels endless |
| **Lesson** | 2–5 consecutive shlokas grouped by meaning (not by a fixed count), about 3–5 min. Gita ≈ 190 lessons in total |
| **Checkpoint** | Last node of each level: 8–10 mixed quiz questions over the level, plus a "level summary" card. Passing threshold 60% with unlimited retries |
| **Card** | One screen in the lesson player (Section 8.5) |

### 9.2 XP and progression

| Action | XP |
|---|---|
| Complete a lesson | 10 |
| All quiz answers right on first try | +5 |
| Write a reflection | +5 |
| Complete a checkpoint | 30 |
| Complete a level | +50 bonus |
| Daily goal met | +10 |
| Streak milestone (7/21/40/108) | +25/50/100/250 |
| Surprise chest (variable) | +5 to +25 |

**Ranks (cosmetic titles from total XP, shown on profile):** Jigyasu (Seeker) 0 → Sadhak (Practitioner) 500 → Abhyasi (Disciplined) 1,500 → Shraddhavan (Faithful) 4,000 → Jnani (Wise) 10,000. Names to be validated by a content advisor for respectfulness (Q-09).

### 9.3 Unlock rules
1. Lessons inside a level unlock **sequentially**. Completing lesson *n* unlocks *n+1*.
2. The next level unlocks when the previous level's **checkpoint** is passed.
3. Already-completed lessons stay replayable (they earn 2 XP on replay, which keeps practice possible without farming).
4. **"Jump ahead"**: a user can unlock a later level by passing its entry checkpoint (≥ 80%). This serves people who already know earlier chapters (S, Q-06).
5. Reader mode (FR-BOOK-05) is always fully open. The path gates only gamified progress, never access to scripture.

### 9.4 Example: Gita Level 2, Lesson 3 (shlokas 2.11–2.13)
1. **Context:** Arjuna has laid down his bow; Krishna begins teaching.
2. **Shloka 2.11:** "अशोच्यानन्वशोचस्त्वं…" with transliteration, Hindi meaning, English meaning, audio.
3. **Shlokas 2.12, 2.13:** the eternal self; the body changes as childhood gives way to youth and old age.
4. **Key insight:** "What changes is the body; what you are does not."
5. **Reflection:** "What loss are you grieving that may be a change rather than an end?"
6. **Quiz:** (a) MCQ on the meaning of 2.13; (b) match: देही → the embodied self; (c) "Who is speaking?"
7. **Complete:** +10 XP, streak +1.

Other books follow the same template. Hanuman Chalisa: 1 level, about 10 lessons of 4 chaupais each, plus a "recite along" mode with line-by-line highlighting. Ramcharitmanas: lessons are built around dohas with their preceding chaupais.

---

## 10. Notifications and triggers

| ID | Trigger | Timing | Copy example | Pri |
|---|---|---|---|---|
| FR-NOT-01 | **Daily verse** | User's reminder time | "आज का श्लोक: 'योगः कर्मसु कौशलम्' · Continue Chapter 2 →" | M |
| FR-NOT-02 | **Streak at risk** | 20:00 local if no lesson today (and the user has a streak of 2 or more) | "Your 6-day streak is waiting. One 3-minute lesson keeps it alive 🪔" | M |
| FR-NOT-03 | **Guest expiry** | Day 5 and Day 6 of guest life, and 12 hours before deletion | "Your progress will be deleted in 2 days. Sign in to keep it." | M |
| FR-NOT-04 | **Jap target** (opt-in) | User-set time | "2 of 5 malas done today. राम नाम" | S |
| FR-NOT-05 | **Milestone** | On achieving | "Level 1 complete! Arjuna's dilemma is now yours to understand." | S |
| FR-NOT-06 | **Festival / special day** | Morning of the day | "Happy Gita Jayanti. Read the shloka Krishna spoke…" | S (1.1) |
| FR-NOT-07 | **Re-engagement** | Day 3 and Day 7 after last open | "Krishna's message for today is waiting." | S |
| FR-NOT-08 | **New bhajan playlist** | On CMS publish, at most weekly | "New: Hanuman Jayanti Bhajans" | C |

**Rules:** at most 2 pushes per user per day; quiet hours 22:00–06:00 local; FR-NOT-01 deep-links to the exact next lesson, or to the Quote view if the user has no active book; each category can be toggled in Settings; emoji use is restrained and design-approved. No push to users who denied permission. Instead, show in-app nudges.

---

## 11. Guest vs signed-in data rules

| Aspect | Guest | Signed-in |
|---|---|---|
| Storage | On device only (local DB) | Local + cloud sync |
| Retention | **7 days from first app launch** (A-06, Q-08), then wiped | Until account deletion |
| Progress across devices | No | Yes |
| Reinstall / clear data | Lost immediately (warned in the FAQ) | Restored on sign-in |
| Push | Allowed (anonymous device token) | Allowed |
| Game high score | Local only | Synced |
| Analytics | Anonymous device ID | Pseudonymous user ID (linked on sign-in, with consent) |

**Expiry behaviour:**
- Countdown shown in the Home banner (FR-AUTH-03) and in Settings.
- At expiry (checked on app open and by a background job), wipe progress, streak, bookmarks, notes and jap history. Keep only non-personal preferences (language, font size) so the user is not re-onboarded from scratch (Q-08).
- Show the "Your guest progress has ended" screen with Sign in and Start again as guest.
- **Interpretation risk:** "lost after 7 days" could also mean 7 days of *inactivity*. I chose "7 days from first launch" because it is simpler, more honest and drives conversion. Founder to confirm (Q-08).

---

## 12. Content and licensing

| Content | Source (proposed) | Licensing notes / risk |
|---|---|---|
| Gita Sanskrit text | Open Gita datasets and APIs on GitHub (for example community "Bhagavad Gita API" projects, vedicscriptures-style JSON datasets) | Sanskrit original is public domain. **Check each repo's licence** (MIT/CC vs unlicensed) before ingesting; snapshot the data into our own CMS and do not depend on a third-party API at runtime |
| Gita Hindi/English translations | Same datasets often bundle translations by Swami Sivananda, Swami Gambhirananda, Swami Tejomayananda, Swami Ramsukhdas, A.C. Bhaktivedanta Swami Prabhupada, Gita Press, etc. | **High risk.** Most modern translations are copyrighted (for example BBT owns Prabhupada's translations; Gita Press owns its Hindi translations; Divine Life Society owns Sivananda's). An open repo **does not** grant rights it does not hold. Options: (a) commission original translations, (b) license one, (c) use translations confirmed to be public domain (pre-1950s authors, subject to legal check per jurisdiction) |
| Ramcharitmanas, Hanuman Chalisa (Awadhi) | Public-domain original text | Original is PD; modern meanings/commentary are not. Commission Hindi and English meanings |
| Valmiki Ramayana | Critical edition texts and older English translations (for example Griffith, 19th c., PD) | PD older translations read archaically; commissioned modern meanings preferred |
| Garuda Purana | PD Sanskrit; older English translations (for example early 20th-century) | Check PD status; content is sensitive (death rituals, punishments) and needs gentle, non-fear-based framing |
| Audio recitation | Commission a reciter or license | Do not rip audio from YouTube or CDs |
| Quotes (splash/QOTD) | Selected Gita shlokas + our own translations | Same translation rule |
| Bhajan videos | YouTube embeds | Rights stay with uploaders; comply with YouTube ToS |
| Game art, music | Original commissioned work | Work-for-hire contracts that assign IP to the company |

**Content governance:** appoint a **content advisor** (a Sanskrit scholar or acharya) to review translations, lesson insights, quiz answers and the game's depiction of Hanuman. Stay non-sectarian (no single sampradaya's commentary is presented as "the" meaning), or label the commentary source clearly (Q-10).

---

## 13. Design language options

Three directions for the founder to choose from (Q-11). All three must meet WCAG AA contrast and support light and dark themes.

### Option A: "Prabhat" (Dawn), warm and modern-minimal
- **Mood:** calm sunrise, clean and contemporary; appeals to P1 and P3
- **Palette:** Saffron `#F28C28`, Marigold `#FFB627`, Cream `#FFF8EE`, Deep Ink `#2B2118`, Tulsi Green (success) `#3E8E5B`
- **Typography:** UI in *Inter* or *Poppins*; shlokas in *Tiro Devanagari Sanskrit* (handles Vedic marks); Hindi body in *Noto Sans Devanagari*
- **Iconography:** thin-line rounded icons, a sun-disc motif, subtle lotus line-art
- **Path style:** soft circular nodes on a gentle river-like path

### Option B: "Vrindavan", playful and illustrated (closest to Duolingo)
- **Mood:** joyful, colourful, game-like; strong for P4 and kids; pairs well with the game
- **Palette:** Peacock Blue `#1B6CA8`, Peacock Teal `#12A4A0`, Feather Green `#7CC242`, Gold `#F5C242`, Off-white `#FAFAF5`
- **Typography:** UI in *Nunito* (rounded); Devanagari in *Baloo 2* (rounded, pairs with Nunito, has full Devanagari); shlokas in *Noto Serif Devanagari* for readability
- **Iconography:** filled, chunky icons; a peacock-feather streak icon; illustrated mascots (a friendly cow or parrot guide, not a deity, to avoid irreverence)
- **Path style:** bouncy 3D-ish nodes along a Yamuna riverbank path

### Option C: "Mandir Sandhya" (Temple Evening), devotional, rich and dark-first
- **Mood:** reverent, intimate, lamp-lit; strong for P2 and long reading or jap sessions
- **Palette:** Deep Maroon `#5A1A1A`, Night Indigo `#1C1B3A`, Temple Gold `#D4A537`, Diya Glow `#FFCF7A`, Sandal `#F3E3C3`
- **Typography:** UI in *Lora* (serif) or *Source Sans 3*; Devanagari in *Mukta* (UI) and *Noto Serif Devanagari* / *Martel* (shlokas)
- **Iconography:** ornamental line icons with temple-arch and diya motifs, gold accents
- **Path style:** a path of lit diyas: completed lessons glow, locked ones are unlit

**APM recommendation:** **Option A as the base system with Option B's illustration style for the path and the game.** It is approachable for every persona, performs well on low-end screens, and keeps reverence without feeling heavy. Option C could ship as the dark theme.

---

## 14. Non-functional requirements

### 14.1 Platform and performance
- **NFR-P-01:** Android 8.0+ and iOS 15+. Android is the launch priority (India share), with iOS at the same time if the cross-platform stack allows (A-07).
- **NFR-P-02:** Cold start to an interactive Home ≤ 2.5 s on a reference mid-range Android device. The splash must not hide slow loads beyond FR-SPL-04.
- **NFR-P-03:** Install size ≤ 40 MB (Android, base); per-book content packs downloaded on demand.
- **NFR-P-04:** Lesson card transitions ≤ 100 ms; jap tap-to-count latency ≤ 50 ms.
- **NFR-P-05:** Works on 2G/3G; all content APIs paginate; images in WebP/AVIF.

### 14.2 Offline
- **NFR-O-01:** Fully offline: Jap, Game, downloaded lessons, Reader for downloaded books, Saved. Online only: Bhajan, sign-in, sync.
- **NFR-O-02:** Progress made offline queues and syncs when connectivity returns. Conflict rule: union of completions, max of streak computed from completion timestamps, last-write-wins for settings.

### 14.3 Devanagari and multilingual rendering
- **NFR-L-01:** Bundle the Devanagari fonts (do not rely on OEM fonts). Rendering must be correct for conjuncts (क्ष, त्र, ज्ञ, श्र, द्ध, ह्म), reph and half-forms, nukta, chandrabindu, visarga, avagraha (ऽ), danda and double danda (। ॥), and Vedic accent marks where used.
- **NFR-L-02:** QA test matrix of at least 50 "torture" shlokas on Samsung, Xiaomi, Vivo/Oppo, Pixel and iPhone.
- **NFR-L-03:** All UI strings externalised (i18n). Content stored per language field (`sa`, `hi`, `awa`, `en`, `iast`) so the future Hindi app can reuse it.
- **NFR-L-04:** Text marked with correct language tags so screen readers pronounce Hindi and Sanskrit correctly.
- **NFR-L-05:** Line breaks never split inside a shloka pada; shloka layout preserves verse structure (two lines per shloka).

### 14.4 Accessibility
- **NFR-A-01:** WCAG 2.1 AA: contrast ≥ 4.5:1 for body text, touch targets ≥ 48 dp.
- **NFR-A-02:** Supports OS dynamic type up to 200% without truncating shlokas (scroll instead).
- **NFR-A-03:** TalkBack/VoiceOver labels on all controls, and the jap count is announced politely (every 10 counts and at mala completion).
- **NFR-A-04:** Reduce-motion setting disables path and celebration animations. The game offers a "gentle speed" mode.
- **NFR-A-05:** Audio for shlokas serves users with low literacy or low vision.

### 14.5 Security and reliability
- **NFR-S-01:** TLS 1.2+ everywhere; tokens in Keystore/Keychain; local DB encrypted for notes.
- **NFR-S-02:** 99.5% crash-free sessions; backend 99.9% monthly availability (the app degrades gracefully when offline).

### 14.6 Privacy and compliance (India DPDP Act, 2023 and DPDP Rules)
- **NFR-PR-01:** Clear, itemised **consent notice** at sign-in covering what data, why, and how to withdraw, available in English and Hindi (other scheduled languages later).
- **NFR-PR-02:** **Data minimisation:** collect name, email/phone and progress only. No contacts, location or microphone (except the future opt-in speech-count mode).
- **NFR-PR-03:** **Children:** the DPDP Act requires verifiable parental consent for processing data of users under 18, and prohibits tracking, behavioural monitoring and targeted ads aimed at children. Implement an age gate at sign-in. Under-18 accounts need a parental-consent flow or a reduced "guest-like" mode with no behavioural analytics (Q-13). The game must not include ads or tracking SDKs.
- **NFR-PR-04:** Rights: access, correction and erasure (account deletion in-app within 2 taps from Settings; data purged within 30 days), plus a grievance officer contact.
- **NFR-PR-05:** Breach notification process (to the Data Protection Board and affected users) documented before launch.
- **NFR-PR-06:** Diaspora users: GDPR (EU/UK) and CCPA/CPRA (California) basics: lawful basis, a privacy policy, a do-not-sell statement (we do not sell data).
- **NFR-PR-07:** Reflection notes are sensitive personal content: private, encrypted, never used for analytics or training.
- **NFR-PR-08:** App Store and Play data-safety labels completed accurately; Apple account-deletion requirement met.

---

## 15. Analytics events (MVP tracking plan, abridged)

| Event | Key properties | KPI served |
|---|---|---|
| `app_open` | source (organic/push/widget), session_no | DAU, trigger effectiveness |
| `splash_quote_shown` | quote_id, skipped (bool), dwell_ms | Splash value |
| `auth_choice` | method (google/apple/phone/guest) | Sign-up funnel |
| `guest_banner_shown` / `guest_banner_tap` | days_left | Guest conversion |
| `sign_in_completed` | method, was_guest, guest_age_days | Guest → signed-in |
| `guest_data_expired` | items_lost (streak, xp, bookmarks) | Loss metric |
| `onboarding_step_completed` | step, value | Onboarding funnel |
| `book_selected` / `book_notify_me` | book_id | Content prioritisation |
| `lesson_started` / `lesson_completed` | book_id, level, lesson_id, duration_s, quiz_score, reflection_written | Completion, engagement |
| `checkpoint_result` | level, score, passed | Difficulty tuning |
| `streak_updated` / `streak_broken` | new_length, prev_length | Streak KPIs |
| `streak_milestone` | milestone | Habit depth |
| `daily_goal_met` | goal_type | Habit |
| `qotd_viewed` / `qotd_saved` / `qotd_shared` | quote_id | Variable reward |
| `verse_bookmarked` / `verse_highlighted` / `note_added` | book_id, verse_ref | Investment |
| `jap_session` | mantra_id, taps, malas, duration_s | Jap adoption |
| `jap_target_met` | target_malas | Jap habit |
| `bhajan_play` | playlist_id, video_id, watch_s | Bhajan engagement |
| `bhajan_unavailable` | video_id | Content ops |
| `game_start` / `game_end` | score, duration_s, cause | Game engagement |
| `push_permission` | granted (bool), prompt_context | Opt-in |
| `push_received` / `push_opened` | category, deeplink | Trigger CTR |
| `settings_changed` | setting, value | Personalisation |
| `account_deleted` | reason (optional) | Churn, compliance |

Analytics respect consent (NFR-PR-01/03). Under-18 accounts send only aggregate, non-behavioural events.

---

## 16. Monetization

**MVP:** free, no ads, no paywall (A-03). The priority is habit and trust; ads next to scripture risk feeling irreverent.

**Phase 2: Store (founder requirement 9)**
- Catalogue: Rudraksha (1–14 mukhi, malas), tulsi and sandalwood malas, puja samagri kits (festival-specific: Diwali, Navratri, Janmashtami), Gita and Ramcharitmanas print editions, diyas, idols, incense.
- **Model options:** (a) affiliate links (lowest effort, low margin), (b) marketplace with vetted sellers, (c) own inventory or D2C (highest margin and highest ops load). Recommend (a) → (b) as a staged path (Q-14).
- **Contextual commerce:** "You completed your 108th mala, upgrade to a certified Rudraksha mala", or festival kits surfaced near festival dates. Gentle, opt-out-able, never inside a lesson.
- **Key risks:** Rudraksha authenticity (fakes are common; require lab certification such as an X-ray report), returns and logistics, GST and invoicing, payment gateway (UPI/cards). Physical goods are exempt from Apple/Google in-app purchase requirements.
- **Other future levers (not committed):** optional premium (offline audio packs, advanced commentary), voluntary dakshina/donation, sponsored festival playlists. Each needs a separate review for impact on trust.

---

## 17. Risks and mitigations

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Translation copyright infringement (open repos bundle copyrighted translations) | High | High | Legal review per source; commission or license translations; keep provenance metadata per verse |
| R-02 | Religious sensitivity: game depiction of Hanuman, gamifying scripture, Garuda Purana fear content | Medium | High | Content advisor sign-off; respectful game-over; non-fear framing; feedback channel; avoid sectarian claims |
| R-03 | Guest 7-day wipe causes anger or bad reviews | Medium | Medium | Clear upfront notice, 3 reminders, an easy one-tap sign-in, keep preferences |
| R-04 | Devanagari rendering bugs on OEM devices | Medium | High | Bundled fonts, device test matrix, screenshot tests |
| R-05 | YouTube ToS: no background play, embed restrictions, video takedowns | High | Medium | Availability checks, CMS flags, manage expectations; long term, own or licensed audio for background play |
| R-06 | Low retention once novelty fades | Medium | High | Hook loop, streak freeze, short lessons, varied rewards, festival triggers; weekly cohort review |
| R-07 | Notification fatigue causes opt-outs or uninstalls | Medium | Medium | Cap of 2/day, user control, personalised timing |
| R-08 | DPDP non-compliance, especially children's data via the game | Medium | High | Age gate, parental consent flow, no ads/trackers in the game, DPO/grievance officer |
| R-09 | Game resembles Chrome dino or other titles (IP or store rejection) | Low | Medium | Original art direction brief; distinct mechanics (cloud leap, strike); legal review of final assets |
| R-10 | Scope creep (5 modules + 5 books) delays MVP | High | High | MVP limited to 2 full books; strict M/S/C priorities; phase gates |
| R-11 | Content production bottleneck (190+ Gita lessons, quizzes, reflections) | High | High | Lesson template + CMS; AI-assisted drafting with mandatory scholar review; launch with Levels 1–6 complete and add 1 level per week if needed (Q-15) |
| R-12 | Store authenticity and fraud (Phase 2) | Medium | High | Certified suppliers, returns policy, start with affiliate |

---

## 18. Assumptions

| ID | Assumption |
|---|---|
| A-01 | KPI targets are benchmarks from comparable habit/content apps and will be re-baselined after 4 weeks of data |
| A-02 | "Offer 5 texts" means all 5 are *visible* at launch, but only the Gita and Hanuman Chalisa have full content in MVP; the others are "Coming soon" |
| A-03 | MVP is free with no ads |
| A-04 | The splash quote shows on every cold start; returning users can skip it after 1 s so it does not feel like friction |
| A-05 | The Home streak is a *learning* streak (lesson-based). Jap has its own streak; the north-star metric combines both |
| A-06 | Guest retention = 7 days from first launch (not from last activity), and the guest data lives only on the device |
| A-07 | A single cross-platform codebase (for example Flutter or React Native, engineering to decide) ships Android and iOS together |
| A-08 | "Hindi/Sanskrit" for quotes = Sanskrit original + Hindi meaning; English meaning is an optional toggle |
| A-09 | "Mentor-style" = Krishna's words framed as guidance to the user (Arjuna-like), plus a personal greeting line written in our voice, never put in Krishna's mouth |
| A-10 | Bhajan playlists are curated by the founder via the CMS; the app does not search YouTube on behalf of users |
| A-11 | The game is a tab of its own, always accessible, with no lesson gating |
| A-12 | A user-chosen mantra in Naam Jap is stored only on the device/account and never moderated or shared |
| A-13 | Primary launch market is India; diaspora served with the same build (English UI) |

---

## 19. Open questions for the founder

| ID | Question | APM recommendation |
|---|---|---|
| Q-01 | Should Quote of the Day be a 6th bottom-nav tab, or stay on Home only? | Home only + full-screen Quote view + widget (Section 7.2) |
| Q-02 | Confirm the 5th text: Hanuman Chalisa vs Srimad Bhagavatam vs Sundar Kand? | Hanuman Chalisa now; Bhagavatam in Phase 2; Sundar Kand inside Ramcharitmanas |
| Q-03 | Is it acceptable to launch with 2 full books + 3 "Coming soon"? | Yes; it reduces risk R-10/R-11 |
| Q-04 | What counts for the streak: lessons only, or also jap/reading? | Lessons only for the Home streak; separate jap streak |
| Q-05 | Should free reading (Reader mode) count toward the streak? | No for streak, yes for the north-star metric |
| Q-06 | Allow "jump ahead" tests for people who already know the text? | Yes (Should) |
| Q-07 | Should the game be tied to lessons (bonus or unlock)? | Cosmetic bonus only; never lock the game |
| Q-08 | Does the 7-day guest limit run from first launch or from last activity? Should preferences survive the wipe? | From first launch; keep non-personal preferences |
| Q-09 | Are rank names (Jigyasu → Jnani) acceptable, or should gamified titles be avoided? | Validate with the content advisor |
| Q-10 | Which translation/commentary lineage (if any) should the app follow? Budget for commissioning translations? | Non-sectarian, commissioned Hindi + English meanings |
| Q-11 | Which design language: A, B, C or a hybrid? | A + B illustrations; C as dark theme |
| Q-12 | Show social proof such as "12,400 devotees read this today"? | Yes, once the numbers are meaningful |
| Q-13 | Minimum age? Build a parental-consent flow in MVP, or restrict sign-in to 18+ (kids play as guests)? | Legal advice needed; default to an 18+ sign-in plus a kids-safe guest mode for MVP |
| Q-14 | Store model: affiliate, marketplace or own inventory? | Affiliate → marketplace |
| Q-15 | Must all 18 Gita chapters be ready at launch? | At least Levels 1–6 at launch, then weekly releases |
| Q-16 | Final app name and whether "Gita" in the name limits the multi-text positioning | Brand exercise before store listing |
| Q-17 | Should the splash show an audio recitation of the quote? | Optional, muted by default |
| Q-18 | Timeline and team for the separate Hindi-only app, and should it share an account with this app? | Shared backend + account; separate store listing |

---

## 20. Release phasing

| Phase | Duration (est.) | Deliverables | Exit criteria |
|---|---|---|---|
| **Phase 0: Discovery and content** | 4–6 weeks | Founder sign-off on this BRD; design language chosen; licensing decisions; content advisor onboarded; Gita Levels 1–6 + Hanuman Chalisa authored; game art direction | Q-01..Q-11 answered; content pipeline producing at least 10 lessons/week |
| **Phase 1: MVP build** | 10–12 weeks | All "M" requirements; CMS; analytics; DPDP compliance | QA pass on Devanagari matrix; crash-free ≥ 99.5% in beta |
| **Closed beta** | 3 weeks | 300–500 users (India + diaspora) via Play testing track and TestFlight | D7 ≥ 15% in beta; no Sev-1 bugs; sentiment check on guest expiry and game |
| **Public launch (Android + iOS)** | n/a | Store listings, ASO, launch around a meaningful date (for example Gita Jayanti) | n/a |
| **Phase 1.1** | +6–10 weeks | Ramcharitmanas, Valmiki Ramayana Essentials, Garuda Purana paths; streak freeze; widget; share cards; festival triggers; remaining Gita levels | D30 ≥ 10% |
| **Phase 2** | +3–6 months | Store; audio for all texts; game worlds + leaderboards; social/family features; Srimad Bhagavatam | Store GMV and attach-rate targets set in Store PRD |
| **Phase 3** | TBD | Separate Hindi-only app (out of scope here) | n/a |

---

## 21. Traceability: founder requirements → BRD

| # | Founder requirement | Covered in |
|---|---|---|
| 1 | Mentor-style splash with Gita quote in Hindi/Sanskrit; sign-in; guest 7-day loss | 8.1, 11, A-04, A-06, A-08, A-09, Q-08 |
| 2 | Home: streak, Duolingo-style levels, Quote of the Day | 8.3, 9 |
| 3 | Book selection: 4 texts + proposed 5th; open Gita source; licensing | 8.4, 12, R-01, Q-02, Q-03 |
| 4 | English UI, Hindi/Sanskrit scripture; future Hindi app out of scope | 5.4, 14.3, A-08, Q-18 |
| 5 | Naam Jap counter, 108 malas, targets, history | 8.6 |
| 6 | Bhajan YouTube playlists via vidIQ research; YouTube terms | 8.7, R-05, A-10 |
| 7 | Original offline Hanuman runner game | 8.8, R-02, R-09 |
| 8 | 2–3 design languages | 13, Q-11 |
| 9 | Store (Phase 2) | 16, 5.3, Q-14 |
| 10 | Bottom nav; QOTD conflict | 7.1, 7.2, Q-01 |
