# Business Requirements Document: "Gita App" (working title)

## 0. Document control

| Field | Value |
|---|---|
| Version / status | v0.2, decision-complete draft for Senior PM review and founder sign-off. Sign-off starts development |
| Product | Gita App: a devotional reading, listening and habit app for Hindu scriptures (Android first) |
| Author / date | APM, 9 Nov 2026 |
| Reviewers | Senior PM, Founder, Senior Developer, Senior QA, Design Lead |
| Inputs | BRD v0.1; Senior PM Review v0.1 (decision table #1–#20, "SPM #n"); founder voice note (F-01..F-12); founder update (F-13..F-16) |

**Conventions.** `FR-<module>-<nn>` IDs from v0.1 are kept where the requirement survives; new ones are marked *(new)*. Priority is **M** (MVP) or **1.1**; there is no "Should" tier because the founder asked for a lean first build (F-10). `F-nn` = founder decision, `D-nn` = default adopted at sign-off, `A-nn` = assumption, `Q-nn` = open question.

---

## 1. Change log v0.1 → v0.2

| Area | v0.1 → v0.2 | Driver |
|---|---|---|
| Users, platform | Four mixed personas, Android + iOS → older devotees in India, Android first (iOS 1.1) | F-07 |
| Growth | Share cards in 1.1 → one-tap WhatsApp / Status QOTD share with install link, MVP | F-04 |
| Audio | Phase 2 (but M audio buttons) → commissioned Gita + Chalisa, background play, MVP | F-03 |
| Plan | Chapter 1 start → 21-day Gita Essentials default | F-05 |
| Game | Kept at launch (SPM #2 overruled) with capped scope and no data | F-06 |
| Texts | Garuda Purana path → read-only section; Sundar Kand next; Store removed | F-01, F-02, F-08 |
| Guest data | 7-day wipe → lock after 7 days, kept until sign-in | F-13 |
| Language, notes | English meaning toggle dropped; notes in Hindi/English text **or voice**, MVP | F-14 |
| Design | Pick 1 of 3 → 3 styles pending founder; dark mode with sunrise/sunset auto theme, MVP | F-15 |
| MVP scope | "S" tier removed; non-essentials moved to 1.1 (list in 6.2) | F-10 |
| Accessibility | WCAG AA → large default text, 7:1 scripture contrast, 56 dp targets, minimal typing | F-07 |
| Streak, splash, privacy | One devotion streak; splash only on first open of day; age check before analytics | SPM #8, #14, #11 |
| SPM gaps fixed | Runway table, exclusive guest KPIs, no Krishna-attributed copy, no fixed festival launch, CMS and clock rules | SPM §4 |
| Open questions | 18 → 5 | F-16 |

---

## 2. Decision log

### 2.1 Founder decisions

| ID | Decision | Source | Status |
|---|---|---|---|
| F-01 | Launch texts: Bhagavad Gita + Hanuman Chalisa. Sundar Kand is the next text (takes Garuda Purana's path slot) | Voice note; SPM #4, #18 | Final |
| F-02 | Garuda Purana: no gamified path; read-only section only (no XP, streak, quiz) | Voice note ("remove the [Garuda Purana?]… I like the read-only section"); **APM interpretation** | **To confirm** (Q-01) |
| F-03 | Commissioned audio of the Gita and Chalisa in MVP, background playback | SPM #5 accepted | Final |
| F-04 | One-tap WhatsApp / Status share of the QOTD image with install link in MVP; primary growth loop | SPM #6 accepted | Final |
| F-05 | New users start on 21-day Gita Essentials; full path second | SPM #7 accepted | Final |
| F-06 | Hanuman runner ships at launch. Tabs: Home, Naam Jap, My Books, Bhajan, Game. Original, offline, simple; no IAP, ads, accounts, leaderboards or data collection | SPM #2 **overruled** | Final |
| F-07 | Target: older devotees in India, seeded via the founder's mother's WhatsApp groups. Large text, high contrast, simple nav, Hindi reading text, minimal typing, phone/Google sign-in, low/mid Android, patchy networks, Android first | Voice note | Final |
| F-08 | Store removed from the roadmap entirely | Voice note; supersedes SPM #19 | Final |
| F-09 | Licensing: founder investigates; top risk and Phase 0 item, not a product-set gate | Voice note; SPM #3 | Final (route: Q-03) |
| F-10 | Launch as soon as the BRD is final; non-essentials to 1.1 | Voice note; SPM #15 | Final |
| F-11 | Under-18 accounts and content advisor/lineage not decided; SPM defaults carried (see D-01, D-02) | Voice note | Final (defaults) |
| F-12 | QOTD stays on Home, not a 6th tab | Founder's 5-tab list; closes v0.1 Q-01 | Final |
| F-13 | Guest data: **lock until sign-in**, never wiped. After 7 days progress freezes and stays on device; restored to the account at sign-in. Copy says "Sign in to keep your progress", never "will be lost" | Founder update | Final |
| F-14 | All UI and section names in English. Scripture and reading text in Hindi (Sanskrit original where relevant). User content (saved items, notes, reflections) may be Hindi or English text **or voice notes**; voice notes are MVP. Regional-language apps are separate products | Founder update | Final |
| F-15 | Keep all three design styles until the founder sees them. Dark mode in MVP: auto theme (light from local sunrise, dark from sunset; coarse location or time zone, fallback 06:00/18:30) plus Auto / Light / Dark override | Founder update; supersedes SPM #13 | Final (style choice: Q-02) |
| F-16 | v0.2 must be decision-complete; only genuinely open questions remain | Founder update | Final |

### 2.2 Defaults adopted at sign-off (founder may override at sign-off; otherwise final)

| ID | Default | Basis |
|---|---|---|
| D-01 | Accounts are 18+. A one-tap age question runs before analytics; under-18 users use everything on device with no analytics, no lock and no expiry. The game needs no account | SPM #11 |
| D-02 | Non-sectarian content; the meaning source is credited on every verse. The founder names a content advisor in Phase 0 week 1 (action, not a question) | SPM Founder Q6 |
| D-03 | Zero analytics from the game, including no Game-tab view event | F-06 read strictly |
| D-04 | 1.1 order: iOS, Sundar Kand, rest of Ramcharitmanas, Garuda Purana read-only, sankalps | F-01, SPM #18 |
| D-05 | APM dispositions of other SPM items (below), subject to Senior PM review | This BRD |

**APM dispositions of SPM items the founder did not address:** #8 one devotion streak, adopted (the primary persona does jap and Chalisa daily). #9 sankalps: only Essentials in MVP, others 1.1. #10 sandhya reminder presets and Tue/Sat Chalisa nudge, adopted. #12 meaning language: superseded by F-14. #14 splash, adopted. #15 festival launch date: replaced by "launch when ready". #16 family features Phase 2, household-ready data model. #17 YouTube compliance items, adopted. #20 ranks dropped from MVP.

---

## 3. Executive summary

Gita App is a free Android app that helps **older Hindi-speaking devotees in India** build a daily habit of reading, listening to and reciting scripture, starting with the **Bhagavad Gita** and the **Hanuman Chalisa**. It combines **YouVersion** (small daily portions, a daily verse, audio, plans) with a **Duolingo**-style path, plus three daily utilities: **Naam Jap**, curated **Bhajans** and an offline **Hanuman runner game**.

Growth follows existing behaviour: every morning this audience forwards a devotional "suprabhat" image to family WhatsApp groups. The app makes its **Quote of the Day** the best such image, shareable in one tap with an install link, seeded through the founder's mother's groups.

**Why now:** current apps are reference readers with small fonts and no habit loop, and no scripture app owns the morning WhatsApp moment. Original texts are public domain; cost and risk sit in translations, audio and commentary (Section 11).

**MVP goal:** D30 retention ≥ 12% and ≥ 0.25 share-attributed installs per weekly active sharer.

---

## 4. Goals and metrics

**Goals:** G1 build a daily devotional habit; G2 grow through WhatsApp sharing at near-zero acquisition cost; G3 convert guests to signed-in users so progress is safe.

KPIs at 90 days are hypotheses, re-baselined after 4 weeks (A-01).

| Metric | Definition | Target |
|---|---|---|
| D1 / D7 / D30 retention | % of installs active on day N | ≥ 40% / 20% / 12% |
| Weekly Devotional Days (north star) | Mean days/week a WAU completes a lesson, a mala or a full Chalisa | ≥ 3.0 |
| DAU/MAU | Stickiness | ≥ 25% |
| Essentials completion | % of starters completing day 21 within 35 days | ≥ 15% |
| QOTD share rate | % of WAU sharing ≥ 1 card/week | ≥ 20% |
| Share-attributed installs | Referred installs ÷ weekly active sharers | ≥ 0.25 |
| K-factor | Shares per user × installs per share (30 days) | ≥ 0.3, rising |
| Audio adoption | % of WAU playing ≥ 1 track/week | ≥ 35% |
| Guest outcomes at day 30 (mutually exclusive) | (a) signed in; (b) locked or active guest, opened in last 7 days; (c) uninstalled or inactive 7+ days without signing in | (a) ≥ 35%; report all three |
| Naam Jap adoption | % of WAU completing ≥ 1 mala/week | ≥ 25% |
| Notes adoption (watch) | % of WAU adding ≥ 1 note/week, split text vs voice | Baseline |
| Push opt-in / daily-verse CTR | Android 13+ grants; opens ÷ deliveries | ≥ 60% / ≥ 6% |
| Crash-free sessions | Reference low-end device class | ≥ 99.5% |

Game engagement is not measured (F-06, D-03).

---

## 5. Users and personas

| Persona | Profile | Needs | Key features |
|---|---|---|---|
| **P1 Kamla ji, 61, Lucknow (primary; modelled on the seed user)** | Hindi-first, recites the Chalisa daily, in 6–10 family and satsang WhatsApp groups, sends a suprabhat image each morning; mid-range Android, patchy 4G | Big clear text, listen instead of read, one obvious next step, something good to share, speak rather than type | QOTD share, Chalisa audio, Jap, voice notes |
| **P2 Ramesh ji, 67, Indore (primary)** | Retired, owns a Gita, never finished it; does jap; budget phone | Guided reading, audio on walks, simple navigation | Essentials, background audio, Jap, Bhajan |
| **P3 Family helper (secondary)** | Adult child who installs and sets up the app for a parent | Fast setup, sign-in that survives a phone change | Phone/Google sign-in, Settings |
| Later | Youth (Ananya 26, Vikram 19), diaspora parent (Priya 38) | English-first, iOS | After launch |

Grandchildren will play the Game on a grandparent's phone; acceptable because the game needs no account and collects nothing. **Design centre:** a 60+ user on a 2021-era ₹8–12k Android with 3 GB RAM, Android 10, intermittent 3G/4G and system font already enlarged.

---

## 6. Scope

### 6.1 MVP (Phase 1, Android, India)
- Splash greeting (first open of day); one-tap age check; phone OTP / Google sign-in or guest (lock after 7 days)
- Onboarding (3 screens): starting point, reminder time, notification permission
- Home: devotion streak, today's step, QOTD with **Share to WhatsApp**
- Content: Gita Essentials (21 lessons), full Gita Levels 1–3 (~35 lessons), Hanuman Chalisa (~10 lessons + listen-along), Gita Reader (700 shlokas, Sanskrit + Hindi)
- **Audio:** commissioned Gita (per verse) and Chalisa, background playback
- My Books: Current Reading and Saved (bookmarks, **text and voice notes**)
- Naam Jap, Bhajan (YouTube embeds), Game (capped, Section 9.11)
- Push: daily verse, streak at risk, Tue/Sat Chalisa, guest sign-in reminders
- **Light and dark themes with sunrise/sunset auto switch**
- English UI; analytics after age check; crash reporting; admin CMS

### 6.2 Phase 1.1
iOS (with Sign in with Apple); Sundar Kand, then the rest of Ramcharitmanas; Garuda Purana read-only section (Q-01); remaining Gita levels if not already shipped weekly; sankalps (40-day Chalisa, 21-day jap, custom) and streak/sankalp share cards; daily-goal picker, streak freeze, jump-ahead test, surprise cards, highlights; word-by-word meanings, IAST, more quiz types, journey-style ranks; custom jap mantra, jap heatmap, saved bhajans, widget, festival/Ekadashi pushes (needs a panchang source).

### 6.3 Phase 1.2 and Phase 2
**1.2:** Valmiki Ramayana Essentials (after source-rights check). **Phase 2:** audio for other texts, game additions, "Parivar" household features, Srimad Bhagavatam, English meanings and youth/diaspora personas.

### 6.4 Removed and out of scope
- **Removed:** Store (Rudraksha, puja items, books), with no placeholder or commerce hooks (F-08).
- **Out of scope:** regional-language apps, including the Hindi-only app (separate products; content stored per language for reuse); ads; public user-generated content and forums; astrology; web app.

---

## 7. Hook Model mapping

YouVersion's lessons, in my words: split a huge text into small daily portions, trigger with a daily verse timed to an existing routine, remove friction with audio, reward with daily novelty, and let users invest in plans and streaks that load the next trigger. v0.2 adds the loop this audience already lives in: the family WhatsApp group.

| Phase | Mechanism | Refs |
|---|---|---|
| **Trigger (external)** | (1) A QOTD card arriving in a family group or on a relative's Status: a relationship trigger and the acquisition entry point. (2) Daily-verse push at a sandhya-based time. (3) Tue/Sat Chalisa nudge. (4) Streak-at-risk push | FR-SHR, FR-NOT |
| **Trigger (internal)** | Morning prayer routine; the wish to send something auspicious to the family each morning; the urge to do jap at a fixed time; "I need some direction today" | Reminders, QOTD |
| **Action** | One tap from push to today's step, no login wall; one tap to share to WhatsApp; one tap to play the Chalisa; jap is one big button; hold-to-record instead of typing | FR-HOME, FR-SHR, FR-AUD, FR-NOTE |
| **Reward: Tribe** | Replies and "Jai Shri Krishna" responses after sharing; being the one who shares meaningful verses; relatives joining | FR-SHR |
| **Reward: Hunt** | New shloka and card each day; new bhajan playlists | FR-HOME-05, FR-BHJ |
| **Reward: Self** | Essentials day done, 108 mala, full Chalisa, streak milestones (7, 21, 40, 108) | FR-PATH, FR-JAP |
| **Investment** | Sign-in, devotion streak, plan progress, bookmarks, **personal text and voice notes on verses**, jap history, reminder time. Each share seeds new users into the same groups, who share back and load the next external trigger | FR-AUTH, FR-NOTE, FR-SHR |

**Ethics guardrail (facilitator):** no dark patterns; at most 2 pushes a day; no paid shortcuts; guest copy is honest and never threatens loss; no fear content (Garuda Purana never appears in QOTD, push or share); no chain-message copy ("forward to 10 people").

---

## 8. Navigation

| Tab | Contents |
|---|---|
| **Home** | Streak, today's step, QOTD + Share |
| **Naam Jap** | Counter, mantra, target, history |
| **My Books** | Current Reading (path, Reader, audio), Saved (bookmarks, notes) |
| **Bhajan** | Curated playlists |
| **Game** | Hanuman runner |

Labels always visible (icon + text, ≥ 14 sp). Profile and Settings sit behind one avatar button on Home. A mini-player sits above the tab bar while audio plays.

```
Splash (first open of day) → Age check (first launch) → Sign in | Guest
  → Onboarding: Start point → Reminder → Notification permission → Home
Home → Streak calendar | Today's step → Lesson → Complete (Share) | QOTD → Quote view
     → Avatar → Settings (account, text size, theme, reminders, notes upload, delete data)
My Books → Current Reading (Path | Reader | Player) | Saved (Bookmarks | Notes)
Naam Jap → Mantra / Target / History;  Bhajan → Playlist → Player;  Game → Play
```

---

## 9. Functional requirements

### 9.1 Splash, age check, authentication

| ID | Requirement | Pri |
|---|---|---|
| FR-SPL-01 | Greeting with a Gita shloka: Sanskrit + Hindi meaning + reference. The greeting line is our voice; nothing is put in Krishna's mouth (A-09) | M |
| FR-SPL-02 | CMS pool of ≥ 60 quotes, no repeat within 30 days; cached quote offline | M |
| FR-SPL-03 | Full splash on the first open of each day, tap to continue, no minimum time; later opens go straight to Home | M |
| FR-AGE-01 *(new)* | First launch, before any analytics or push SDK starts: "Are you 18 or older?" (Hindi subtitle) with two large buttons | M |
| FR-AGE-02 *(new)* | Under 18: all features on device; no analytics, marketing push or sign-in; no lock or expiry (D-01) | M |
| FR-AUTH-01 | Options: **Phone number (OTP, auto-read)**, Google, Continue as guest. Apple with iOS in 1.1 | M |
| FR-AUTH-02 | Guest sheet before committing: "Your progress is saved on this phone. After 7 days, sign in to keep your progress." Primary button: Sign in | M |
| FR-AUTH-03 | Home banner for guests: "5 days left in guest mode. Sign in to keep your progress"; after day 7: "Sign in to keep your progress" | M |
| FR-AUTH-04 | Sign-in merges everything local (streak, plan, path, bookmarks, notes incl. voice, jap history, settings) with no loss, including activity during the lock | M |
| FR-AUTH-05 | From day 8 the guest is locked per Section 10 | M |
| FR-AUTH-06 | Sign out; delete account and data within 2 taps of Settings | M |

**Acceptance:** *Given* first launch, *when* the age question is unanswered, *then* no analytics event or third-party SDK call leaves the device (proxy capture in QA). *Given* a locked guest on day 20 with a 12-day streak and 3 voice notes, *when* they sign in by OTP, *then* the streak, notes and history appear and the banner disappears.

### 9.2 Onboarding

| ID | Requirement | Pri |
|---|---|---|
| FR-ONB-01 | "Where would you like to start?": **Gita Essentials, 21 days (preselected)**, Full Gita, Hanuman Chalisa | M |
| FR-ONB-02 | Reminder presets: Brahma muhurta 5:00, Sunrise 6:30 (default), Evening aarti 19:00, Custom (time wheel) | M |
| FR-ONB-03 | Explain the daily verse, then the Android 13+ permission prompt | M |
| FR-ONB-04 | Max 3 screens, all skippable | M |

Daily goal is one lesson per day in MVP; users may continue past it.

### 9.3 Home and devotion streak

| ID | Requirement | Pri |
|---|---|---|
| FR-HOME-01 | Header: greeting, avatar, streak (diya + days); tap opens a calendar showing which act counted each day | M |
| FR-HOME-02 | Today card ("Gita Essentials · Day 4 of 21" or "Continue: Chapter 2, Lesson 3") with Start and Listen buttons | M |
| FR-HOME-03 | Path view: lesson nodes by level, states locked / available / done / checkpoint | M |
| FR-HOME-05 | QOTD card: shloka, Hindi meaning, reference; **Share to WhatsApp** (primary), Listen, Save | M |
| FR-HOME-06 | Guest banner (FR-AUTH-03) | M |
| FR-HOME-07 | Jap summary ("Today: 2/5 malas") | M |

**Streak rules:** a day counts if the user completes a lesson, a 108-count mala or a full Chalisa listen-along between 00:00 and 23:59 local time. Reader browsing and the game do not count. A missed day resets to 0 (freeze in 1.1). Milestones 7, 21, 40, 108, 365 get a celebration screen. Travel never reduces a streak. A completion timestamp earlier than the last recorded one, or a device/server time gap over 24 h at sync, does not create a streak day.

### 9.4 Plans and path

| Concept | Definition |
|---|---|
| Gita Essentials (default) | 21 lessons, ~40 well-known shlokas (e.g. 2.13, 2.20, 2.47, 3.21, 4.7–8, 6.5, 9.22, 12.13–14, 18.66). One day unlocks per calendar day; missed days can be caught up |
| Full Gita path | 18 levels (one per chapter), ~190 lessons of 2–5 shlokas grouped by meaning; Chapter 1 compressed to 3–4 lessons; self-paced |
| Hanuman Chalisa | 1 level, ~10 lessons of 4 chaupais + listen-along |
| Checkpoint | End of each level: 5 multiple-choice questions, pass at 60%, unlimited retries |

| ID | Requirement | Pri |
|---|---|---|
| FR-PATH-01 | Day 21 celebration, then "Continue with the full Gita" with Essentials shlokas marked as read | M |
| FR-PATH-02 | Sequential unlock within a level; next level on checkpoint pass; completed lessons replayable | M |
| FR-PATH-03 | The Reader is never gated: all 700 shlokas readable and playable | M |
| FR-PATH-04 | XP: lesson 10, checkpoint 30, level 50, Essentials 100; no ranks in MVP | M |
| FR-PATH-05 | Unpublished levels show "New chapter coming on <date>" | M |

### 9.5 Lesson player

| ID | Requirement | Pri |
|---|---|---|
| FR-LES-01 | Context card → 2–5 shloka cards → key insight → optional reflection → 2–3 MCQs → completion | M |
| FR-LES-02 | Shloka card: Sanskrit, Hindi meaning, play button with auto-play option | M |
| FR-LES-03 | MCQ only; full-width answer buttons ≥ 56 dp; immediate feedback; wrong answers never block completion | M |
| FR-LES-04 | Reflection prompt is skippable; the answer can be typed (Hindi or English) or recorded, and is saved as a note on the lesson's key verse | M |
| FR-LES-05 | Resumable; current and next level cached offline (text + audio) | M |
| FR-LES-07 | Completion: XP, streak, "Share today's shloka", Next | M |

### 9.6 My Books and Reader

| ID | Requirement | Pri |
|---|---|---|
| FR-BOOK-01 | Library: Bhagavad Gita, Hanuman Chalisa (available); Sundar Kand, Ramcharitmanas, Valmiki Ramayana ("Coming soon" + Notify me). Garuda Purana is not in the gamified library (Q-01) | M |
| FR-BOOK-03 | Several books in progress, one active on Home; switching keeps progress | M |
| FR-BOOK-06 | Reader: chapter → verses; each shows Sanskrit, Hindi meaning, play, bookmark and note buttons; "Play chapter" plays in order | M |
| FR-BOOK-08 | Saved: filter All / Bookmarks / Notes; each opens the verse in context | M |
| FR-BOOK-09 | Text size in 5 steps, default step 3 (scripture 22 sp, meaning 19 sp); respects OS font scale | M |
| FR-BOOK-11 *(new)* | Each verse stores provenance (source, translator, licence, reviewer, date); the CMS cannot publish a verse without a licence on file | M |

### 9.7 Notes and voice notes (FR-NOTE) *(new, F-14)*

| ID | Requirement | Pri |
|---|---|---|
| FR-NOTE-01 | A note can be attached to a verse (Reader, lesson card, Quote view) or created standalone in Saved | M |
| FR-NOTE-02 | Text notes accept Hindi or English via the system keyboard (including its voice typing); no language setting needed | M |
| FR-NOTE-03 | Voice note: one large record button (tap to start, tap to stop), up to 3 minutes, AAC mono ~32 kbps; playback with pause and seek; re-record; delete with confirmation | M |
| FR-NOTE-04 | A note can hold text, a voice recording, or both | M |
| FR-NOTE-05 | Microphone permission is asked only on the first record tap, after a one-line explanation; if denied, text notes still work | M |
| FR-NOTE-06 | Stored locally (encrypted, app-private) immediately; when signed in, uploaded in the background with resume and retry; a Settings toggle limits voice uploads to Wi-Fi | M |
| FR-NOTE-07 | Cloud quota 200 MB per account (about 14 hours of voice); warning at 80% | M |
| FR-NOTE-08 | Notes are private: never shared, analysed or used for training; analytics log only type and duration bucket | M |
| FR-NOTE-09 | Locked guests can open and play existing notes; creating new notes asks them to sign in | M |

**Acceptance:** *Given* airplane mode, *when* the user records a 40 s note on 2.47, *then* it plays back at once, shows under Saved › Notes, survives an app kill, and uploads after sign-in and reconnection.

### 9.8 Audio recitation (FR-AUD) *(new, F-03)*

| ID | Requirement | Pri |
|---|---|---|
| FR-AUD-01 | Commissioned recordings: Gita one file per shloka (700); Chalisa one recording with line timestamps | M |
| FR-AUD-02 | Background playback (media session, foreground service): continues with screen off or in another app; lock-screen and notification controls | M |
| FR-AUD-03 | Mini-player above the tab bar; full player shows the current verse | M |
| FR-AUD-04 | Stream 48–64 kbps mono; cache current and next level; Chalisa bundled in the install for offline use | M |
| FR-AUD-05 | Chalisa listen-along highlights each line; finishing counts for the streak | M |
| FR-AUD-06 | Speed 0.75× / 1×; repeat verse; pauses for calls and respects audio focus | M |

**Acceptance:** *Given* "Play chapter 2" is running, *when* the phone is locked, *then* playback moves to the next verse and the lock screen shows "Gita 2.14" with working controls.

### 9.9 WhatsApp share (FR-SHR) *(new, F-04)*

| ID | Requirement | Pri |
|---|---|---|
| FR-SHR-01 | QOTD card rendered on device: shloka, Hindi meaning, reference, devotional background from a CMS set, app name and a short install URL printed on the image; 1080×1920 (Status) and 1080×1080 (chat). Card design is the same in light and dark theme | M |
| FR-SHR-02 | **WhatsApp** button opens WhatsApp (or WhatsApp Business) directly with the image and a caption (one shloka line + install link). "My status" is the first target in WhatsApp's picker (A-14) | M |
| FR-SHR-03 | No WhatsApp installed: system share sheet | M |
| FR-SHR-04 | Install link carries a referral code (Play Install Referrer); the first open after install is attributed and opens the shared quote. Firebase Dynamic Links is shut down, so engineering picks an own-domain or vendor deep link | M |
| FR-SHR-05 | Referred users see "Shared by your family" on first Home (no names, no contacts read) | M |
| FR-SHR-06 | Same share from Quote view, lesson completion and any Reader verse | M |
| FR-SHR-07 | Today's card pre-rendered by 04:00 so sharing works instantly offline | M |

**Acceptance:** *Given* WhatsApp is installed, *when* the user taps WhatsApp on the QOTD card, *then* WhatsApp opens within 1.5 s on the reference device with image and caption attached.

### 9.10 Naam Jap and Bhajan

| ID | Requirement | Pri |
|---|---|---|
| FR-JAP-01 | Full-screen counter, tap area ≥ 60% of screen width, mantra in large Devanagari, count and malas | M |
| FR-JAP-02 | Presets: राम, राधे राधे, हरे कृष्ण महामंत्र, ॐ नमः शिवाय, श्री हनुमते नमः, ॐ गं गणपतये नमः, जय माता दी, ॐ नमो भगवते वासुदेवाय | M |
| FR-JAP-03 | +1 per tap with haptic; taps under 120 ms apart ignored | M |
| FR-JAP-04 | At 108: distinct haptic, optional bell, mala +1, reset | M |
| FR-JAP-05 | Daily target (1, 3, 5, 11, 21 malas) with ring; keep-awake and dim mode | M |
| FR-JAP-07 | History list of daily totals and lifetime total | M |
| FR-JAP-08 | Undo last tap; reset mala with confirmation; fully offline; counts survive app kill | M |
| FR-BHJ-01 | Founder-curated playlists from the CMS (ordered YouTube IDs + metadata); no release needed to update | M |
| FR-BHJ-03 | Official YouTube IFrame player in an Android WebView (native Android Player API is deprecated); branding and ads untouched; "Open in YouTube" on every video | M |
| FR-BHJ-04 | Unavailable, private, non-embeddable or "made for kids" videos hidden and flagged in the CMS | M |
| FR-BHJ-07 *(new)* | Privacy policy references Google's; YouTube API compliance audit planned if quota exceeds default | M |
| FR-BHJ-08 *(new)* | Note on the Bhajan screen that background listening is available for the Gita and Chalisa recordings | M |

vidIQ is the founder's research tool only, not part of the app.

### 9.11 Game: Hanuman runner (FR-GAME) *(capped scope, F-06)*

Working name "Pavan Putra Run": an original side-scrolling endless runner. All art, characters, sound and code are original; nothing is copied from Chrome's dinosaur game or any other title.

| ID | Requirement | Pri |
|---|---|---|
| FR-GAME-01 | Bundled, offline from first launch; assets ≤ 8 MB | M |
| FR-GAME-02 | One endless level with gradually rising speed | M |
| FR-GAME-03 | Two large on-screen buttons (≥ 72 dp): **Jump** and **Gada** (attack) | M |
| FR-GAME-04 | Three hazard types (rock, gap, one rakshasa to strike or jump) plus cloud platforms | M |
| FR-GAME-05 | Score = distance + rakshasas struck; local high score only | M |
| FR-GAME-06 | Run ends respectfully: Hanuman pauses with "विश्राम"; never shown hurt or humiliated; one Chalisa line on the end screen | M |
| FR-GAME-07 | 60 fps mid-range, stable ≥ 30 fps on the reference low-end device | M |
| FR-GAME-08 | No IAP, ads, accounts, leaderboards, network calls, analytics or third-party SDKs in the game module | M |
| FR-GAME-09 | Advisor approves character and enemy art before build freeze | M |

**Out:** extra worlds, power-ups, shop, cosmetics, lesson tie-ins, double-jump, high-score sync. Any addition is a scope change needing Senior PM approval. The game uses its own art in both app themes.

### 9.12 Notifications

| ID | Trigger | Timing | Copy (English UI, Hindi scripture) | Pri |
|---|---|---|---|---|
| FR-NOT-01 | Daily verse | Reminder time | "Today's shloka: 'योगः कर्मसु कौशलम्'. Listen to today's lesson" | M |
| FR-NOT-02 | Streak at risk | 19:30 if no act today, streak ≥ 2 | "Keep your 6-day streak going: one mala or one lesson" | M |
| FR-NOT-03 | Guest sign-in | Day 6, day 8, then weekly for 4 weeks, then stop | "Sign in to keep your progress" | M |
| FR-NOT-04 | Tue/Sat Chalisa | Reminder time, replaces daily verse | "It's Tuesday. Listen to the Hanuman Chalisa" | M |
| FR-NOT-05 | Re-engagement | Day 3 and 7 after last open | "Today's shloka is waiting for you" | M |
| FR-NOT-06 | Festival / Ekadashi | Morning | Needs panchang source | 1.1 |

**Rules:** max 2 pushes/day; quiet hours 21:30–05:00 except the user's own Brahma muhurta reminder; deep link to the exact next step; per-category toggles; under-18 users get only their own reminder; no words attributed to Krishna.

### 9.13 Theme (FR-THEME) *(new, F-15)*

| ID | Requirement | Pri |
|---|---|---|
| FR-THEME-01 | Every screen ships light and dark variants of the chosen style (Section 12) | M |
| FR-THEME-02 | Settings › Theme: **Auto (default) / Light / Dark** | M |
| FR-THEME-03 | Auto: light from local sunrise, dark from local sunset, computed on device. Source order: (1) coarse location, if the user enables "Use my location for exact sunrise" in Settings (never asked during onboarding); (2) reference coordinates for the device time zone (A-18); (3) fixed 06:00 / 18:30 | M |
| FR-THEME-04 | Times recomputed daily, on time-zone change and offline; location is used on device only, never sent to the server or analytics | M |
| FR-THEME-05 | Switch happens on app foreground or at the next screen change with a short cross-fade; never mid-lesson card, mid-game or on the Jap screen during a session | M |
| FR-THEME-06 | Both variants meet NFR-A-01 contrast | M |

---

## 10. Guest and account data (F-13)

| Aspect | Guest | Signed-in | Under-18 (D-01) |
|---|---|---|---|
| Storage | Device only | Device + cloud | Device only |
| Days 1–7 | Full use | Full use | Full use |
| Day 8 onward | **Locked**: streak, XP and plan progress shown frozen; Saved read-only; new notes need sign-in. Reader, audio, Jap counter, Bhajan and Game stay usable, and activity keeps being recorded locally | n/a | No lock |
| Retention | Kept on device **until sign-in**, then restored to the account (including lock-period activity). Lost only on uninstall or "clear app data", which the guest sheet and FAQ state plainly | Until account deletion (purge within 30 days) | Until uninstall |
| Analytics | Anonymous device ID after age check | Pseudonymous user ID | None |

The 7 days run from first launch on a monotonic timer checked against server time at any connection, so changing the clock does not extend guest mode (QA case).

---

## 11. Content, licensing and runway

### 11.1 Sources

| Content | Source | Note |
|---|---|---|
| Gita Sanskrit | Open datasets, snapshotted into our CMS | Public domain; check each repo's licence |
| Gita and Chalisa Hindi meaning (all 700 + 40 chaupais) | (a) public-domain translation cleared by counsel, (b) commissioned, (c) licensed | **High risk:** most modern translations are copyrighted (Gita Press, BBT, Divine Life Society, Ramsukhdas). An open repo cannot grant rights it lacks (Q-03) |
| Lesson copy (context, insight, MCQ) | In-house; AI drafts only with scholar review | Advisor sign-off |
| Audio | Commissioned reciter, work-for-hire | Never ripped from YouTube or CDs |
| Garuda Purana (1.1) | PD Sanskrit + meaning per (a)–(c) | Advisor-written introduction; never in QOTD, push or share |
| Valmiki (1.2) | Critical editions may carry editorial rights | Check first |
| Game art, card backgrounds | Commissioned, IP assigned | Phase 0 contracts |

**Founder deliverable in Phase 0:** a one-page licensing decision with cost for Hindi meanings. It is not a product gate, but FR-BOOK-11 blocks unlicensed content, so it sets the launch date in practice.

**Governance (D-02):** the content advisor reviews meanings, lesson insights, MCQ answers, card text, Garuda Purana framing and the game's Hanuman.

### 11.2 Runway

| Item | At launch |
|---|---|
| Gita Essentials | 21 lessons (day-gated, cannot be exhausted early) |
| Full path | Levels 1–3, ~35 lessons |
| Chalisa | 10 lessons + listen-along |
| Reader | 700 shlokas with Hindi meaning and audio |
| QOTD pool | 60 quotes (2 months) |

A typical user finishes Essentials on day 21 and reaches the end of Level 3 around day 56 at one lesson/day. Producing **≥ 10 lessons/week** after launch adds ~80 lessons by then (to about Level 7) and completes all 18 levels in ~16 weeks. A 3-lessons-a-day user reaches the edge around day 33 and sees FR-PATH-05. **Phase 0 exit:** 66 lessons authored and reviewed, pipeline proven at 10/week.

---

## 12. Design language (F-15)

All three styles stay in play until the founder chooses (Q-02). Each must be mocked in **light and dark** on three screens (Home, shloka card, Jap) and shown on a real low-end phone in Phase 0 week 1. Development builds on design tokens, so the chosen style drops in without rework; non-visual work starts immediately.

| Style | Mood | Light palette | Dark palette | APM view for 60+ users |
|---|---|---|---|---|
| **A "Prabhat" (Dawn)** | Calm sunrise, modern-minimal | Saffron `#F28C28`, Marigold `#FFB627`, Cream `#FFF8EE` bg, Deep Ink `#2B2118` text, Tulsi `#3E8E5B` | Ink `#1E1712` bg, Cream text, Marigold accent | Strongest legibility on low-end screens (recommended) |
| **B "Vrindavan"** | Playful, illustrated, closest to Duolingo | Peacock Blue `#1B6CA8`, Teal `#12A4A0`, Green `#7CC242`, Gold `#F5C242`, Off-white `#FAFAF5` bg | Night Teal `#0E2A33` bg, Off-white text, Gold accent | Lively but busier; natural fit for the game |
| **C "Mandir Sandhya"** | Reverent, lamp-lit | Sandal `#F3E3C3` bg, Maroon `#5A1A1A` text, Temple Gold `#D4A537` | Indigo `#1C1B3A` bg, Diya Glow `#FFCF7A` accent, Sandal text | Beautiful for evening jap; check daytime contrast |

**Typography (all styles):** shlokas in *Tiro Devanagari Sanskrit*, Hindi in *Noto Sans Devanagari*, UI in *Noto Sans*. **If no style is chosen by the end of Phase 0 week 1, the build proceeds on A's tokens** and swaps when the founder decides.

---

## 13. Non-functional requirements

**Platform and performance**
- NFR-P-01: Android 8.0+ at launch; iOS 15+ in 1.1; cross-platform stack chosen by the Senior Developer with the game engine in mind.
- NFR-P-02: Cold start to interactive Home ≤ 3 s on the reference low-end device, ≤ 2 s on mid-range.
- NFR-P-03: Install ≤ 40 MB, including game (≤ 8 MB) and bundled Chalisa audio (≤ 6 MB).
- NFR-P-04: Jap tap-to-count ≤ 50 ms; card transition ≤ 100 ms; voice recording starts ≤ 300 ms after tap.
- NFR-P-05: Patchy networks: retry with backoff, cached content instead of spinners longer than 3 s, WebP images, ≤ 5 MB/day typical data excluding audio streams.
- NFR-P-06: Peak memory ≤ 250 MB on 3 GB devices; ANR rate inside Play vitals limits.

**Offline:** NFR-O-01: Jap, Game, Chalisa (text + audio), cached lessons and audio, Gita Reader text, Saved, notes (incl. recording), today's share card and theme switching work offline. Online only: Bhajan, sign-in, sync, uncached audio. NFR-O-02: offline progress queues and syncs; completions are unioned, the streak is recomputed from timestamps, settings are last-write-wins, notes never overwrite (both versions kept on conflict).

**Language and Devanagari**
- NFR-L-01: Bundled fonts; correct conjuncts, reph, nukta, chandrabindu, visarga, avagraha and dandas.
- NFR-L-02: QA matrix of 50 difficult shlokas on Samsung, Redmi, Vivo/Oppo/Realme and Pixel at 200% scale, in both themes.
- NFR-L-03: UI strings externalised (English); content stored per language field (`sa`, `hi`, `awa`, `en`) so separate regional apps can reuse it.
- NFR-L-04: Language tags for screen readers; never break inside a pada.

**Accessibility for older users**
- NFR-A-01: Scripture and meaning text contrast ≥ 7:1 and all other text ≥ 4.5:1, in both themes. Touch targets ≥ 56 dp (primary ≥ 64 dp).
- NFR-A-02: Body text ≥ 18 sp; OS font scale up to 200% without truncation.
- NFR-A-03: One primary action per screen; no swipe-only or hidden gestures; predictable Back.
- NFR-A-04: No required free text except the phone number; voice notes offered wherever notes are.
- NFR-A-05: TalkBack labels everywhere; jap count announced every 10 and at mala; reduce-motion disables celebrations.

**Security and reliability:** NFR-S-01: TLS 1.2+, tokens in Keystore, notes encrypted at rest. NFR-S-02: ≥ 99.5% crash-free sessions; 99.9% backend availability.

**Privacy (DPDP Act 2023 and Rules 2025)**
- NFR-PR-01: Itemised consent notice at sign-in in English and Hindi (a legal notice, so the English-only UI rule does not apply).
- NFR-PR-02: Collect name (optional), phone or email, progress and the user's own notes. Microphone only while recording a voice note. Coarse location only if opted in for sunrise times, used on device. No contacts. Sharing uses the OS intent; WhatsApp data is never read.
- NFR-PR-03: Age check before analytics (FR-AGE-01); under-18 rules per D-01; the game collects nothing from anyone.
- NFR-PR-04: In-app access, correction and erasure, including voice files; purge within 30 days; grievance officer contact.
- NFR-PR-05: Breach process documented, Indian privacy counsel sign-off in Phase 0 (obligations phase in through 2027; counsel to confirm dates). Play data-safety label covers referral attribution, microphone and optional location.

---

## 14. Analytics (MVP)

Events start only after an adult age answer and consent; none carries note text, audio or location; nothing from the game (D-03).

`app_open` (source: organic / push / share_link) · `auth_choice`, `sign_in_completed` (method, was_guest, was_locked) · `guest_locked` · `onboarding_step_completed` · `plan_day_completed`, `lesson_completed` (ids, duration, quiz_score) · `streak_updated`, `streak_broken` (length, qualifying_act) · `audio_play`, `audio_complete` (track, background, cached) · `qotd_viewed`, `qotd_shared` (quote, surface, target, format) · `install_attributed` (referral_code, quote) · `verse_bookmarked`, `note_added` (type text / voice / both, duration bucket) · `jap_session` (mantra, malas) · `bhajan_play`, `bhajan_unavailable` · `theme_applied` (mode, source) · `push_permission`, `push_opened` · `settings_changed`, `account_deleted`.

---

## 15. Risks

| ID | Risk | L / I | Mitigation |
|---|---|---|---|
| R-01 | Translation copyright; the founder's check may take time | High / High | Options (a)–(c); per-verse provenance; CMS blocks unlicensed text |
| R-02 | Game delays launch (SPM: 25–35% of effort) | High / High | Hard cap (9.11); separate game track and developer from Phase 0; art commissioned week 1 |
| R-03 | Religious sensitivity (Hanuman, gamified scripture, Garuda Purana) | Med / High | Advisor sign-off; respectful run end; Garuda Purana kept out of QOTD, push, share |
| R-04 | Share loop underperforms or feels like spam | Med / High | Quality cards, no chain copy; weekly K-factor review; CMS-editable designs |
| R-05 | Attribution gaps (no Dynamic Links; Status links) | Med / Med | Install Referrer + own domain; printed URL; Phase 0 spike |
| R-06 | Audio commission cost and time | Med / High | Chalisa, Essentials, Chapters 1–3 first; rest weekly |
| R-07 | Low-end performance, Devanagari bugs | Med / High | Reference device in CI; bundled fonts; test matrix |
| R-08 | Locked guests lose data by uninstalling | Med / Med | Plain warning; persistent banner; one-tap OTP |
| R-09 | DPDP (tracking before age known, children on shared phones, voice data) | Med / High | Age check before SDKs; game collects nothing; encrypted private notes; counsel review |
| R-10 | Content production bottleneck | High / High | Runway plan (11.2); 10 lessons/week |
| R-11 | YouTube: no background play, takedowns | High / Med | Availability checks; own audio for background listening |
| R-12 | Seed network saturates; older users struggle with OTP or mic permission | Med / Med | Add satsang and temple groups in 1.1; SMS auto-read; family-helper setup; text fallback |
| R-13 | Voice-note storage cost; sunrise estimate off by up to ~45 min via time zone | Med / Low | 3-min cap, 32 kbps, quota, resumable upload; optional exact location, manual override |

---

## 16. Assumptions

| ID | Assumption |
|---|---|
| A-01 | KPI targets are benchmarks to re-baseline after 4 weeks; MVP is free with no ads; India only |
| A-07 | One cross-platform codebase; iOS follows from it in 1.1 |
| A-09 | "Mentor-style" = Krishna's words quoted as guidance plus a greeting in our own voice |
| A-14 | WhatsApp has no public API to post straight to Status; "My status" is one tap inside WhatsApp's picker. Clickable Status-caption links are not guaranteed, hence the printed URL. Verified in a Phase 0 spike |
| A-15 | The seed network reaches 200–500 people in month one; beta is recruited from it |
| A-16 | "UI in English" covers tabs, buttons, settings and push framing; quoted shlokas and meanings stay Hindi/Sanskrit |
| A-18 | Time-zone sunrise fallback uses one reference point per zone (Asia/Kolkata → about 21°N 79°E) |

---

## 17. Open questions (genuinely open)

| ID | Question | Owner | Needed by | If unanswered |
|---|---|---|---|---|
| Q-01 | Confirm Garuda Purana is read-only (no XP, streak, quiz), in a separate section outside the gamified library, shipping in 1.1 | Founder | Sign-off | Proceed as written (F-02) |
| Q-02 | Which design style: Prabhat, Vrindavan or Mandir Sandhya, after seeing light and dark mocks? | Founder | End of Phase 0 week 1 | Build on A, swap later (Section 12) |
| Q-03 | Licensing route and cost for the Hindi meanings: public domain, commissioned or licensed | Founder (F-09) | Phase 0 week 3 | Commission; launch date moves with it |
| Q-04 | Phase 0 budget and team: reciter, translation, advisor, privacy counsel, game artist/developer, build team size | Founder | Sign-off | Senior Developer cannot commit dates |
| Q-05 | Final app name and trademark search | Founder | Before Play listing | Working title in beta only |

Closed in v0.2: guest policy (F-13), UI language (F-14), dark mode (F-15), under-18 (D-01), lineage (D-02), game data (D-03), 1.1 order (D-04), and all v0.1 questions (texts, QOTD tab, streak, jump-ahead, game tie-in, ranks, social proof, Store, runway, splash audio, Hindi app).

---

## 18. Release phasing

Durations are APM estimates pending Senior Developer sizing (Q-04). Phase 0 runs as parallel tracks, not a sequential gate (F-10).

| Phase | Duration | Deliverables | Exit criteria |
|---|---|---|---|
| **Phase 0: Setup** | 3–4 weeks | Sign-off; style mocks and choice (Q-02); licensing decision (Q-03); advisor named; reciter booked, Chalisa + Essentials recorded; game art and contracts; 66 lessons authored; share/attribution spike; counsel review | Licensed meanings for launch content; 10 lessons/week pipeline; share spike passes on 3 OEM devices |
| **Phase 1: Build (Android)** | 8–10 weeks | All M requirements; CMS (editor / reviewer / publisher roles, provenance, playlists, quotes, card backgrounds); game on its own track | Devanagari matrix and low-end device pass, both themes; crash-free ≥ 99.5% |
| **Closed beta** | 2 weeks | 100–300 users from the seed WhatsApp groups via Play closed testing | D7 ≥ 15%; weekly share rate ≥ 20%; no Sev-1; usability test with 5 users aged 60+ (incl. voice notes) |
| **Launch** | n/a | Play listing (English, with Hindi description); seed share wave. Ram Navami / Hanuman Jayanti 2027 is an opportunity, not a gate | n/a |
| **Phase 1.1** | +6–8 weeks | Section 6.2, led by iOS and Sundar Kand | D30 ≥ 12%; K-factor rising |
| **Phase 1.2 / 2** | +6 weeks / TBD | Section 6.3 | Set in later PRDs |

**Engineering and QA review:** the SPM review §6 checklists apply. v0.2 adds: guest lock and merge, voice-note storage and resumable upload, sunrise calculation and theme switching (both themes in the Devanagari matrix), WhatsApp intent and attribution without Dynamic Links, background audio, and the separate game track's estimate.

---

## 19. Traceability

| Founder input | Covered in |
|---|---|
| R1 splash, sign-in, guest policy | 9.1, 10, F-13 |
| R2 Home: streak, levels, QOTD | 9.3, 9.4 |
| R3 books, Gita source, licensing | 9.6, 11, F-01, F-02, F-09 |
| R4 English UI, Hindi scripture, other-language apps separate | 6.4, 13, F-14 |
| R5 Naam Jap; R6 Bhajan, vidIQ | 9.10 |
| R7 Hanuman runner | 9.11, F-06, R-02 |
| R8 design languages | 12, F-15, Q-02 |
| R9 Store | Removed (F-08) |
| R10 nav, QOTD placement | 8, F-12 |
| F-03 audio, F-04 share, F-05 Essentials | 9.8, 9.9 and 7, 9.4 |
| F-07 older devotees; F-14 voice notes; F-15 auto theme | 5, 13; 9.7; 9.13, 12 |
