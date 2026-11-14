# Business Requirements Document: "Gita App" (working title)

## 0. Document control

| Field | Value |
|---|---|
| Version / status | v0.3, decision-complete draft for Senior PM review and founder sign-off. Sign-off starts development |
| Product | Gita App: a free devotional reading, listening and habit app for Hindu scriptures (Android only in this phase) |
| Working title | "Gita App" until the name is decided (Q-05). Naming research: `/home/user/gita-app/docs/App_Name_Options.md` (founder's suggestion under review: "Bhakti Mart") |
| Author / date | APM, 10 Nov 2026 |
| Reviewers | Senior PM, Founder, Senior Developer, Senior QA, Design Lead (founder plus AI agent team, F-20) |
| Inputs | BRD v0.2; Senior PM Review v0.1 ("SPM #n"); founder voice note (F-01..F-12); founder update 1 (F-13..F-16); **founder update 2 (F-17..F-21)** |

**Conventions.** `FR-<module>-<nn>` IDs are kept where the requirement survives; new ones are marked *(new)*, materially changed ones *(changed v0.3)*. Priority is **M** (MVP) or **1.1**. `F-nn` = founder decision, `D-nn` = default adopted at sign-off, `A-nn` = assumption, `Q-nn` = open question, `R-nn` = risk.

---

## 1. Change log

### 1.1 v0.2 → v0.3

| Area | v0.2 → v0.3 | Driver |
|---|---|---|
| Texts | 1.1 read-only section for one text → **removed entirely** from MVP, 1.1 and the next phases; section, FR, content, risk and open-question references deleted; Q-01 closed | F-17 |
| Design | Three styles pending → **Prabhat selected** (light + dark); Vrindavan and Mandir Sandhya kept as a "considered, not chosen" note; Q-02 closed | F-18 |
| Content licensing | Public domain / commissioned / licensed → **public-domain or openly licensed only** (PD, CC0, CC-BY, CC-BY-SA); no commissioned or paid translations; source + licence recorded per verse; unclear licence = excluded; in-house original meanings as fallback; Credits screen added; Q-03 closed | F-19, D-07 |
| Audio | Commissioned reciter, all 700 shlokas → **zero-cost route**: founder/family recordings and openly licensed recordings for Sanskrit/Avadhi; on-device Hindi TTS for meanings of every verse; quality trade-off flagged (11.3); audio KPI target lowered to ≥ 25% | F-19, D-08 |
| Budget and team | Unknown (Q-04) → **founder + AI agent team, total < ₹10,000, target ₹0**; free tiers only; cost table added (Section 13); Q-04 closed | F-20 |
| Platform | Android first, iOS in 1.1 → **Android only**; iOS deferred until budget exists (no Apple developer fee) | F-20 |
| Sign-in | Phone OTP + Google + guest → **Google sign-in + guest**; phone OTP deferred (SMS is not reliably free) | F-20, D-06 |
| Backend / CMS | Unspecified backend + admin CMS → **Firebase Spark plan** (no billing account) + **Git-based content pipeline** with licence-checking CI instead of a hosted CMS | F-20, D-10 |
| Voice notes | Cloud upload, 200 MB quota → **device-only, covered by Android Auto Backup**; text notes and progress still sync | F-20, D-09 |
| Share link | Own domain or vendor deep link → **free Firebase Hosting domain** + Play Install Referrer | F-20, D-11 |
| Advisor, counsel, art | Paid roles implied → volunteer content advisor; DPDP self-assessment instead of paid counsel; game and card art made in-house or CC0 | F-20, D-12, D-14 |
| Release | Beta "2 weeks" → **≥ 14 consecutive days with ≥ 12 opted-in testers** (Play requirement for new personal accounts) | A-21 |
| App name | Folded into Q-05 → still open, pointer to naming doc; package ID kept name-neutral | F-21 |
| Open questions | 5 → **1** (app name) | F-16, F-17..F-21 |

### 1.2 v0.1 → v0.2 (history, unchanged)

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
| MVP scope | "S" tier removed; non-essentials moved to 1.1 | F-10 |
| Accessibility | WCAG AA → large default text, 7:1 scripture contrast, 56 dp targets, minimal typing | F-07 |
| Streak, splash, privacy | One devotion streak; splash only on first open of day; age check before analytics | SPM #8, #14, #11 |
| SPM gaps fixed | Runway table, exclusive guest KPIs, no Krishna-attributed copy, no fixed festival launch, CMS and clock rules | SPM §4 |
| Open questions | 18 → 5 | F-16 |

---

## 2. Decision log

### 2.1 Founder decisions

| ID | Decision | Source | Status |
|---|---|---|---|
| F-01 | Launch texts: Bhagavad Gita + Hanuman Chalisa. Sundar Kand is the next text | Voice note; SPM #4, #18 | Final |
| F-02 | ~~Garuda Purana as a read-only section~~ | Voice note (APM interpretation) | **Superseded by F-17** |
| F-03 | ~~Commissioned audio of the Gita and Chalisa in MVP~~. Background playback stays MVP | SPM #5 | **Audio source superseded by F-19 / D-08**; background playback Final |
| F-04 | One-tap WhatsApp / Status share of the QOTD image with install link in MVP; primary growth loop | SPM #6 accepted | Final |
| F-05 | New users start on 21-day Gita Essentials; full path second | SPM #7 accepted | Final |
| F-06 | Hanuman runner ships at launch. Tabs: Home, Naam Jap, My Books, Bhajan, Game. Original, offline, simple; no IAP, ads, accounts, leaderboards or data collection | SPM #2 **overruled** | Final |
| F-07 | Target: older devotees in India, seeded via the founder's mother's WhatsApp groups. Large text, high contrast, simple nav, Hindi reading text, minimal typing, low/mid Android, patchy networks. ~~Phone/Google sign-in, Android first~~ | Voice note | Final; **sign-in and platform amended by F-20** |
| F-08 | Store removed from the roadmap entirely | Voice note; supersedes SPM #19 | Final |
| F-09 | ~~Licensing: founder investigates; route open~~ | Voice note; SPM #3 | **Resolved by F-19** |
| F-10 | Launch as soon as the BRD is final; non-essentials to 1.1 | Voice note; SPM #15 | Final |
| F-11 | Under-18 accounts and content advisor/lineage: SPM defaults carried (D-01, D-02) | Voice note | Final (defaults) |
| F-12 | QOTD stays on Home, not a 6th tab | Founder's 5-tab list | Final |
| F-13 | Guest data: lock until sign-in, never wiped. After 7 days progress freezes and stays on device; restored to the account at sign-in. Copy says "Sign in to keep your progress", never "will be lost" | Founder update 1 | Final |
| F-14 | All UI and section names in English. Scripture and reading text in Hindi (Sanskrit original where relevant). User content may be Hindi or English text or voice notes; voice notes are MVP. Regional-language apps are separate products | Founder update 1 | Final |
| F-15 | Dark mode in MVP: auto theme (light from local sunrise, dark from sunset; fallback 06:00/18:30) plus Auto / Light / Dark override. ~~Keep three styles until the founder sees them~~ | Founder update 1 | Final; **style choice resolved by F-18** |
| F-16 | The BRD must be decision-complete; only genuinely open questions remain | Founder update 1 | Final |
| **F-17** *(new)* | **Garuda Purana removed entirely**: not in MVP, Phase 1.1 or the next 2–3 phases. No section, placeholder, "coming soon" tile or content work. Closes Q-01 | Founder update 2 | Final |
| **F-18** *(new)* | **Design style: Prabhat** for launch, light and dark. Vrindavan and Mandir Sandhya considered, not chosen. Closes Q-02 | Founder update 2 | Final |
| **F-19** *(new)* | **Only free, public-domain or openly licensed texts, translations and recordings** (e.g. CC0, CC-BY with attribution). No commissioned or paid licensed translations. Intake records source + licence per verse; unclear licence = excluded. Commissioned audio is unaffordable; MVP audio moves to a zero-cost route with the quality trade-off flagged. Closes Q-03 | Founder update 2 | Final |
| **F-20** *(new)* | **Budget and team:** founder + AI agent team; total budget under ₹10,000, ideally ₹0 ("free basis only"). Free tiers only (e.g. Firebase Spark, free analytics, GitHub, free fonts). One-time Google Play developer fee (US$25) is the main unavoidable cost. **Android only**; iOS out until budget exists. Nothing that needs paid services: prefer Google sign-in; phone OTP only if within free quota. Closes Q-04 | Founder update 2 | Final |
| **F-21** *(new)* | App name still open, researched separately (founder's suggestion "Bhakti Mart"). "Gita App" stays the working title; see `/home/user/gita-app/docs/App_Name_Options.md` | Founder update 2 | Final (name itself: Q-05) |

### 2.2 Defaults adopted at sign-off (founder may override at sign-off; otherwise final)

| ID | Default | Basis |
|---|---|---|
| D-01 | Accounts are 18+. A one-tap age question runs before analytics; under-18 users use everything on device with no analytics, no lock and no expiry. The game needs no account | SPM #11 |
| D-02 | Non-sectarian content; the meaning source is credited on every verse. The founder names a **volunteer** content advisor in Phase 0 week 1 (action, not a question; unpaid per F-20) | SPM Founder Q6, F-20 |
| D-03 | Zero analytics from the game, including no Game-tab view event | F-06 read strictly |
| D-04 *(changed v0.3)* | 1.1 order: Sundar Kand, rest of Ramcharitmanas, sankalps, more recorded recitations. iOS leaves 1.1 and waits for budget (6.4) | F-01, F-17, F-20 |
| D-05 | APM dispositions of other SPM items (below), subject to Senior PM review | v0.2 |
| **D-06** *(new)* | **Sign-in = Google (Android Credential Manager account picker) or guest.** Phone OTP is not built in MVP: the Spark plan's SMS allowance is small and changes, so it cannot be relied on at ₹0 (A-19). Every Play-enabled phone already has a Google account (A-25) | F-20 ("phone OTP only if within free quota") |
| **D-07** *(new)* | **Hindi meaning source order per verse:** (1) public-domain translation (A-22); (2) CC0 / CC-BY / CC-BY-SA text with attribution; (3) original in-house meaning written by the founder/AI agent team **from the Sanskrit only**, reviewed by the advisor, published as our own work. NC, ND, "all rights reserved", unlicensed repos and scraped datasets are excluded. One source per book where possible, so the voice stays consistent | F-19 |
| **D-08** *(new)* | **Audio route (₹0):** Sanskrit/Avadhi recitation from (1) founder/family recordings made on a phone, with a signed one-line release, and (2) recordings with an explicit PD/CC0/CC-BY/CC-BY-SA licence from the rights holder. Hindi meanings for **all** verses via on-device Android TTS. No TTS for Sanskrit (mispronounces). Founder names the reciter(s) in Phase 0 week 1 (action) | F-19 |
| **D-09** *(new)* | **Voice notes stay on the device** and are included in Android Auto Backup to the user's own Google Drive (free, 25 MB per app). No cloud upload in MVP: Cloud Storage for Firebase needs the paid-tier billing account on new projects (A-20). Text notes and progress sync via Firestore | F-14, F-20 |
| **D-10** *(new)* | **No hosted CMS.** Content lives as versioned JSON in a GitHub repo; GitHub Actions validates licence and review fields; the published bundle is served from Firebase Hosting (9.14) | F-20 |
| **D-11** *(new)* | Share links use a free Firebase Hosting subdomain (`<site>.web.app`), not a paid domain. The site name is chosen after Q-05; a new Hosting site can be added later in the same project | F-20 |
| **D-12** *(new)* | Privacy: DPDP self-assessment against a written checklist plus a published privacy policy; no paid counsel in this phase. Counsel review moves to "when budget exists" (6.4); risk R-09 raised | F-20 |
| **D-13** *(new)* | Google Play **personal** developer account in the founder's name (no company needed; the developer name is public on the listing). Android package ID is name-neutral (e.g. `app.<neutral>.gita`) because it cannot change after first upload, while the display name can | F-20, F-21 |
| **D-14** *(new)* | Game art, card backgrounds and store graphics are made in-house (original, AI-assisted allowed) or taken from CC0 sources, each with source + licence recorded like verses. The advisor approves any depiction of Hanuman | F-19, F-20 |

**APM dispositions of SPM items the founder did not address (unchanged):** #8 one devotion streak, adopted. #9 sankalps: only Essentials in MVP, others 1.1. #10 sandhya reminder presets and Tue/Sat Chalisa nudge, adopted. #12 meaning language: superseded by F-14. #14 splash, adopted. #15 festival launch date: replaced by "launch when ready". #16 family features Phase 2, household-ready data model. #17 YouTube compliance items, adopted. #20 ranks dropped from MVP.

---

## 3. Executive summary

Gita App (working title, F-21) is a free Android app that helps **older Hindi-speaking devotees in India** build a daily habit of reading, listening to and reciting scripture, starting with the **Bhagavad Gita** and the **Hanuman Chalisa**. It combines **YouVersion** (small daily portions, a daily verse, audio, plans) with a **Duolingo**-style path, plus three daily utilities: **Naam Jap**, curated **Bhajans** and an offline **Hanuman runner game**.

Growth follows existing behaviour: every morning this audience forwards a devotional "suprabhat" image to family WhatsApp groups. The app makes its **Quote of the Day** the best such image, shareable in one tap with an install link, seeded through the founder's mother's groups.

**How it is built:** by the founder and an AI agent team on free tiers only (Firebase Spark, GitHub, open fonts), with the US$25 Google Play fee as the only planned spend and a hard ceiling of ₹10,000 (Section 13). All texts, meanings and recordings are public domain, openly licensed or our own work, recorded per verse (Section 11).

**Why now:** current apps are reference readers with small fonts and no habit loop, and no scripture app owns the morning WhatsApp moment.

**MVP goal:** D30 retention ≥ 12% and ≥ 0.25 share-attributed installs per weekly active sharer, at ≤ ₹10,000 total spend.

---

## 4. Goals and metrics

**Goals:** G1 build a daily devotional habit; G2 grow through WhatsApp sharing at near-zero acquisition cost; G3 convert guests to signed-in users so progress is safe; **G4 stay within the free tiers (no recurring cost) up to the Spark scale ceiling (13.3).**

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
| Audio adoption *(changed v0.3)* | % of WAU playing ≥ 1 track/week, split recorded vs TTS | ≥ 25% (was 35%; lowered for amateur/TTS audio, 11.3) |
| Guest outcomes at day 30 (mutually exclusive) | (a) signed in; (b) locked or active guest, opened in last 7 days; (c) uninstalled or inactive 7+ days without signing in | (a) ≥ 35%; report all three |
| Naam Jap adoption | % of WAU completing ≥ 1 mala/week | ≥ 25% |
| Notes adoption (watch) | % of WAU adding ≥ 1 note/week, split text vs voice | Baseline |
| Push opt-in / daily-verse CTR | Android 13+ grants; opens ÷ deliveries | ≥ 60% / ≥ 6% |
| Crash-free sessions | Reference low-end device class | ≥ 99.5% |
| Spend *(new)* | Cumulative cash spend; peak daily use of each Spark quota | ≤ ₹10,000; no quota > 70% on any day |

Game engagement is not measured (F-06, D-03).

---

## 5. Users and personas

| Persona | Profile | Needs | Key features |
|---|---|---|---|
| **P1 Kamla ji, 61, Lucknow (primary; modelled on the seed user)** | Hindi-first, recites the Chalisa daily, in 6–10 family and satsang WhatsApp groups, sends a suprabhat image each morning; mid-range Android, patchy 4G | Big clear text, listen instead of read, one obvious next step, something good to share, speak rather than type | QOTD share, Chalisa audio, Jap, voice notes |
| **P2 Ramesh ji, 67, Indore (primary)** | Retired, owns a Gita, never finished it; does jap; budget phone | Guided reading, audio on walks, simple navigation | Essentials, background audio, Jap, Bhajan |
| **P3 Family helper (secondary)** | Adult child who installs and sets up the app for a parent | Fast setup, sign-in that survives a phone change, picks the parent's own Google account | Google sign-in, Settings |
| Later | Youth (Ananya 26, Vikram 19), diaspora parent (Priya 38) | English-first, iOS | After launch, iOS when budget exists |

Grandchildren will play the Game on a grandparent's phone; acceptable because the game needs no account and collects nothing. **Design centre:** a 60+ user on a 2021-era ₹8–12k Android with 3 GB RAM, Android 10, intermittent 3G/4G and system font already enlarged.

---

## 6. Scope

### 6.1 MVP (Phase 1, Android only, India)
- Splash greeting (first open of day); one-tap age check; **Google sign-in** or guest (lock after 7 days)
- Onboarding (3 screens): starting point, reminder time, notification permission
- Home: devotion streak, today's step, QOTD with **Share to WhatsApp**
- Content: Gita Essentials (21 lessons), full Gita Levels 1–3 (~35 lessons), Hanuman Chalisa (~10 lessons + listen-along), Gita Reader (700 shlokas, Sanskrit + Hindi meaning)
- **Audio (zero-cost route, 11.3):** recorded Chalisa (bundled) and recorded Essentials shlokas at launch, more chapters added weekly; Hindi meaning read aloud by on-device TTS for every verse; background playback
- My Books: Current Reading and Saved (bookmarks, **text and voice notes**)
- Naam Jap, Bhajan (YouTube embeds), Game (capped, Section 9.11)
- Push: daily verse, streak at risk, Tue/Sat Chalisa, guest sign-in reminders
- **Prabhat design, light and dark themes with sunrise/sunset auto switch**
- English UI; analytics after age check; crash reporting; **Credits & licences screen**; Git-based content pipeline (9.14)

### 6.2 Phase 1.1
Sundar Kand, then the rest of Ramcharitmanas; remaining Gita levels if not already shipped weekly; recorded recitation for the remaining Gita chapters; sankalps (40-day Chalisa, 21-day jap, custom) and streak/sankalp share cards; daily-goal picker, streak freeze, jump-ahead test, surprise cards, highlights; word-by-word meanings, IAST, more quiz types, journey-style ranks; custom jap mantra, jap heatmap, saved bhajans, widget; festival/Ekadashi pushes (needs a free, openly licensed panchang source or on-device calculation).

### 6.3 Phase 1.2 and Phase 2
**1.2:** Valmiki Ramayana Essentials, only if a PD/openly licensed edition and meaning pass the F-19 check. **Phase 2:** recorded audio for other texts, game additions, "Parivar" household features, Srimad Bhagavatam, English meanings and youth/diaspora personas.

### 6.4 Deferred until budget exists (not scheduled)
| Item | Why deferred | Approx. cost when revisited |
|---|---|---|
| iOS app + Sign in with Apple | Apple Developer Program fee | US$99/year |
| Phone number OTP sign-in | SMS is billed beyond a small free allowance | Per SMS |
| Cloud sync of voice notes | Needs Cloud Storage on the paid (Blaze) plan | Usage-based |
| Professionally recorded recitation | Not affordable | Per commission |
| Own domain for share links | ₹0 alternative works (D-11) | ~₹800–1,200/year |
| Indian privacy counsel review | Not affordable; self-assessment instead (D-12) | Per engagement |
| Firebase Blaze plan with a budget cap | Only when DAU nears the Spark ceiling (13.3) | Usage-based |

Paid or commissioned translations stay out regardless of budget (F-19).

### 6.5 Removed and out of scope
- **Removed:** Store (Rudraksha, puja items, books), with no placeholder or commerce hooks (F-08).
- **Out of scope:** any text not listed in 6.1–6.3 (F-17); regional-language apps, including the Hindi-only app (separate products; content stored per language for reuse); ads; paid features; public user-generated content and forums; astrology; web app.

---

## 7. Hook Model mapping

YouVersion's lessons, in my words: split a huge text into small daily portions, trigger with a daily verse timed to an existing routine, remove friction with audio, reward with daily novelty, and let users invest in plans and streaks that load the next trigger. The loop this audience already lives in is the family WhatsApp group.

| Phase | Mechanism | Refs |
|---|---|---|
| **Trigger (external)** | (1) A QOTD card arriving in a family group or on a relative's Status: a relationship trigger and the acquisition entry point. (2) Daily-verse push at a sandhya-based time. (3) Tue/Sat Chalisa nudge. (4) Streak-at-risk push | FR-SHR, FR-NOT |
| **Trigger (internal)** | Morning prayer routine; the wish to send something auspicious to the family each morning; the urge to do jap at a fixed time; "I need some direction today" | Reminders, QOTD |
| **Action** | One tap from push to today's step, no login wall; one tap to share to WhatsApp; one tap to play the Chalisa; jap is one big button; hold-to-record instead of typing; sign-in is one tap on an account already on the phone | FR-HOME, FR-SHR, FR-AUD, FR-NOTE, FR-AUTH |
| **Reward: Tribe** | Replies and "Jai Shri Krishna" responses after sharing; being the one who shares meaningful verses; relatives joining. A familiar family voice reciting may itself be a reward for the seed network (untested; watch in beta) | FR-SHR, FR-AUD |
| **Reward: Hunt** | New shloka and card each day; new bhajan playlists; newly recorded chapters announced on Home | FR-HOME-05, FR-BHJ, FR-AUD |
| **Reward: Self** | Essentials day done, 108 mala, full Chalisa, streak milestones (7, 21, 40, 108) | FR-PATH, FR-JAP |
| **Investment** | Sign-in, devotion streak, plan progress, bookmarks, **personal text and voice notes on verses**, jap history, reminder time. Each share seeds new users into the same groups, who share back and load the next external trigger | FR-AUTH, FR-NOTE, FR-SHR |

**Ethics guardrail (facilitator):** no dark patterns; at most 2 pushes a day; no paid shortcuts; guest copy is honest and never threatens loss; no fear-based content; no chain-message copy ("forward to 10 people").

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
Splash (first open of day) → Age check (first launch) → Sign in with Google | Guest
  → Onboarding: Start point → Reminder → Notification permission → Home
Home → Streak calendar | Today's step → Lesson → Complete (Share) | QOTD → Quote view
     → Avatar → Settings (account, text size, theme, reminders, Credits & licences, delete data)
My Books → Current Reading (Path | Reader | Player) | Saved (Bookmarks | Notes)
Naam Jap → Mantra / Target / History;  Bhajan → Playlist → Player;  Game → Play
```

---

## 9. Functional requirements

### 9.1 Splash, age check, authentication

| ID | Requirement | Pri |
|---|---|---|
| FR-SPL-01 | Greeting with a Gita shloka: Sanskrit + Hindi meaning + reference. The greeting line is our voice; nothing is put in Krishna's mouth (A-09) | M |
| FR-SPL-02 | Content-bundle pool of ≥ 60 quotes, no repeat within 30 days; cached quote offline | M |
| FR-SPL-03 | Full splash on the first open of each day, tap to continue, no minimum time; later opens go straight to Home | M |
| FR-AGE-01 | First launch, before any analytics or push SDK starts: "Are you 18 or older?" (Hindi subtitle) with two large buttons | M |
| FR-AGE-02 | Under 18: all features on device; no analytics, marketing push or sign-in; no lock or expiry (D-01) | M |
| FR-AUTH-01 *(changed v0.3)* | Options: **Sign in with Google** (Credential Manager account picker; accounts already on the phone shown first, no password typing) and **Continue as guest**. No phone OTP, no Apple sign-in in this phase (D-06, 6.4) | M |
| FR-AUTH-02 | Guest sheet before committing: "Your progress is saved on this phone. After 7 days, sign in to keep your progress." Primary button: Sign in with Google | M |
| FR-AUTH-03 | Home banner for guests: "5 days left in guest mode. Sign in to keep your progress"; after day 7: "Sign in to keep your progress" | M |
| FR-AUTH-04 | Sign-in merges everything local (streak, plan, path, bookmarks, notes incl. voice, jap history, settings) with no loss, including activity during the lock. Voice files stay on device and are linked to the account (D-09) | M |
| FR-AUTH-05 | From day 8 the guest is locked per Section 10 | M |
| FR-AUTH-06 | Sign out; delete account and data within 2 taps of Settings | M |
| FR-AUTH-07 *(new)* | If the phone has several Google accounts, the picker shows name and email large enough to read; a one-line hint says "Choose your own account, not your child's" (P3 setup) | M |
| FR-AUTH-08 *(new)* | No Google account on the device or picker cancelled: user stays a guest with no error; the banner remains | M |

**Acceptance:** *Given* first launch, *when* the age question is unanswered, *then* no analytics event or third-party SDK call leaves the device (proxy capture in QA). *Given* a locked guest on day 20 with a 12-day streak and 3 voice notes, *when* they sign in with Google, *then* the streak, notes and history appear and the banner disappears.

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
| FR-HOME-05 | QOTD card: shloka, Hindi meaning, reference; **Share to WhatsApp** (primary), Listen (recitation if recorded, else meaning via TTS), Save | M |
| FR-HOME-06 | Guest banner (FR-AUTH-03) | M |
| FR-HOME-07 | Jap summary ("Today: 2/5 malas") | M |

**Streak rules:** a day counts if the user completes a lesson, a 108-count mala or a full Chalisa listen-along between 00:00 and 23:59 local time. Reader browsing and the game do not count. A missed day resets to 0 (freeze in 1.1). Milestones 7, 21, 40, 108, 365 get a celebration screen. Travel never reduces a streak. A completion timestamp earlier than the last recorded one, or a device/server time gap over 24 h at sync, does not create a streak day.

### 9.4 Plans and path

| Concept | Definition |
|---|---|
| Gita Essentials (default) | 21 lessons, ~40 well-known shlokas (e.g. 2.13, 2.20, 2.47, 3.21, 4.7–8, 6.5, 9.22, 12.13–14, 18.66). One day unlocks per calendar day; missed days can be caught up. All ~40 have recorded recitation at launch (11.3) |
| Full Gita path | 18 levels (one per chapter), ~190 lessons of 2–5 shlokas grouped by meaning; Chapter 1 compressed to 3–4 lessons; self-paced |
| Hanuman Chalisa | 1 level, ~10 lessons of 4 chaupais + listen-along |
| Checkpoint | End of each level: 5 multiple-choice questions, pass at 60%, unlimited retries |

| ID | Requirement | Pri |
|---|---|---|
| FR-PATH-01 | Day 21 celebration, then "Continue with the full Gita" with Essentials shlokas marked as read | M |
| FR-PATH-02 | Sequential unlock within a level; next level on checkpoint pass; completed lessons replayable | M |
| FR-PATH-03 | The Reader is never gated: all 700 shlokas readable; every verse has "Listen to meaning" (TTS); recitation where recorded | M |
| FR-PATH-04 | XP: lesson 10, checkpoint 30, level 50, Essentials 100; no ranks in MVP | M |
| FR-PATH-05 | Unpublished levels show "New chapter coming on <date>" | M |

### 9.5 Lesson player

| ID | Requirement | Pri |
|---|---|---|
| FR-LES-01 | Context card → 2–5 shloka cards → key insight → optional reflection → 2–3 MCQs → completion | M |
| FR-LES-02 | Shloka card: Sanskrit, Hindi meaning, play button (recitation, then meaning via TTS) with auto-play option | M |
| FR-LES-03 | MCQ only; full-width answer buttons ≥ 56 dp; immediate feedback; wrong answers never block completion | M |
| FR-LES-04 | Reflection prompt is skippable; the answer can be typed (Hindi or English) or recorded, and is saved as a note on the lesson's key verse | M |
| FR-LES-05 | Resumable; current and next level cached offline (text + recorded audio) | M |
| FR-LES-07 | Completion: XP, streak, "Share today's shloka", Next | M |

### 9.6 My Books and Reader

| ID | Requirement | Pri |
|---|---|---|
| FR-BOOK-01 *(changed v0.3)* | Library: Bhagavad Gita, Hanuman Chalisa (available); Sundar Kand, Ramcharitmanas, Valmiki Ramayana ("Coming soon" + Notify me). No other titles | M |
| FR-BOOK-03 | Several books in progress, one active on Home; switching keeps progress | M |
| FR-BOOK-06 | Reader: chapter → verses; each shows Sanskrit, Hindi meaning, a one-line source credit, play, bookmark and note buttons; "Play chapter" plays in order | M |
| FR-BOOK-08 | Saved: filter All / Bookmarks / Notes; each opens the verse in context | M |
| FR-BOOK-09 | Text size in 5 steps, default step 3 (scripture 22 sp, meaning 19 sp); respects OS font scale | M |
| FR-BOOK-11 *(changed v0.3)* | Each verse, meaning, recording and image stores provenance: source title, author/translator/reciter, edition or URL, **licence (PD-India / CC0 / CC-BY / CC-BY-SA / own work)**, licence evidence link, attribution text, reviewer, review date. The pipeline cannot publish an item with an empty or non-allowed licence (9.14) | M |
| FR-BOOK-12 *(new)* | Settings › **Credits & licences**: every source, translator, reciter and asset with its licence and required attribution, generated from the provenance data; also lists open-source software licences | M |

### 9.7 Notes and voice notes (FR-NOTE)

| ID | Requirement | Pri |
|---|---|---|
| FR-NOTE-01 | A note can be attached to a verse (Reader, lesson card, Quote view) or created standalone in Saved | M |
| FR-NOTE-02 | Text notes accept Hindi or English via the system keyboard (including its voice typing); no language setting needed | M |
| FR-NOTE-03 | Voice note: one large record button (tap to start, tap to stop), up to 3 minutes, AAC mono ~32 kbps; playback with pause and seek; re-record; delete with confirmation | M |
| FR-NOTE-04 | A note can hold text, a voice recording, or both | M |
| FR-NOTE-05 | Microphone permission is asked only on the first record tap, after a one-line explanation; if denied, text notes still work | M |
| FR-NOTE-06 *(changed v0.3)* | Stored locally (encrypted, app-private) immediately. **Text notes** sync to the account when signed in. **Voice recordings stay on the device** and are included in Android Auto Backup (D-09) | M |
| FR-NOTE-07 *(changed v0.3)* | When voice files exceed the 25 MB Auto Backup allowance (~140 minutes at 32 kbps; A-26), the newest files are backed up first and Saved shows "Some older voice notes are only on this phone". No cloud quota UI | M |
| FR-NOTE-08 | Notes are private: never shared, analysed or used for training; analytics log only type and duration bucket | M |
| FR-NOTE-09 | Locked guests can open and play existing notes; creating new notes asks them to sign in | M |
| FR-NOTE-10 *(new)* | Settings shows one honest line: "Voice notes are kept on this phone and in your phone's Google backup." | M |

**Acceptance:** *Given* airplane mode, *when* the user records a 40 s note on 2.47, *then* it plays back at once, shows under Saved › Notes and survives an app kill. *Given* a signed-in user restores a new phone from their Google backup, *when* they open the app, *then* backed-up voice notes play and text notes sync from the account.

### 9.8 Audio (FR-AUD) *(changed v0.3, F-19, D-08)*

| ID | Requirement | Pri |
|---|---|---|
| FR-AUD-01 | **Recitation** comes only from founder/family recordings (signed release) or recordings with an explicit PD/CC0/CC-BY/CC-BY-SA licence (11.3). Gita: one file per shloka; Chalisa: one recording with line timestamps | M |
| FR-AUD-02 | Background playback (media session, foreground service): continues with screen off or in another app; lock-screen and notification controls. Applies to recitation and TTS meaning alike | M |
| FR-AUD-03 | Mini-player above the tab bar; full player shows the current verse and the reciter credit | M |
| FR-AUD-04 | Recitation as AAC mono 32–48 kbps; per-chapter audio packs downloaded from the content host and cached; current and next level cached; Chalisa bundled in the install for offline use | M |
| FR-AUD-05 | Chalisa listen-along highlights each line; finishing counts for the streak | M |
| FR-AUD-06 | Speed 0.75× / 1×; repeat verse; pauses for calls and respects audio focus | M |
| FR-AUD-07 *(new)* | **"Listen to meaning"** on every verse uses the device's Android TTS engine with a Hindi voice, synthesised to a local file so it plays through the same player and in background. If no Hindi voice is installed, a one-time sheet links to the system TTS settings; the button never fails silently | M |
| FR-AUD-08 *(new)* | Verses without recorded recitation show "Recitation coming soon" next to the meaning play button; "Play chapter" plays recitation where available and the TTS meaning for every verse (toggle "Also read the meaning", default on) | M |
| FR-AUD-09 *(new)* | Sanskrit and Avadhi text is never sent to TTS | M |
| FR-AUD-10 *(new)* | Newly published recorded chapters appear as a Home card "New: Chapter 4 recitation" once (Hunt reward) | M |

**Acceptance:** *Given* "Play chapter 2" is running with the meaning toggle on, *when* the phone is locked, *then* playback moves verse to verse (recitation where recorded, then the Hindi meaning) and the lock screen shows "Gita 2.14" with working controls. *Given* a device with no Hindi TTS voice, *when* the user taps Listen to meaning, *then* the sheet explains how to add it and the recitation (if any) still plays.

### 9.9 WhatsApp share (FR-SHR)

| ID | Requirement | Pri |
|---|---|---|
| FR-SHR-01 | QOTD card rendered on device: shloka, Hindi meaning, reference, devotional background from the content-bundle set (own or CC0, D-14), app name and a short install URL printed on the image; 1080×1920 (Status) and 1080×1080 (chat). Card design is the same in light and dark theme. A CC-BY meaning carries its short credit on the card | M |
| FR-SHR-02 | **WhatsApp** button opens WhatsApp (or WhatsApp Business) directly with the image and a caption (one shloka line + install link). "My status" is the first target in WhatsApp's picker (A-14) | M |
| FR-SHR-03 | No WhatsApp installed: system share sheet | M |
| FR-SHR-04 *(changed v0.3)* | Install link on the free Firebase Hosting domain (`<site>.web.app/s/<code>`, D-11) redirects to the Play listing with a referral code read by the Play Install Referrer API; the first open after install is attributed and opens the shared quote. Android App Links via `assetlinks.json` on the same site. No paid deep-link vendor | M |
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
| FR-JAP-04 | At 108: distinct haptic, optional bell (own or CC0 sound), mala +1, reset | M |
| FR-JAP-05 | Daily target (1, 3, 5, 11, 21 malas) with ring; keep-awake and dim mode | M |
| FR-JAP-07 | History list of daily totals and lifetime total | M |
| FR-JAP-08 | Undo last tap; reset mala with confirmation; fully offline; counts survive app kill | M |
| FR-BHJ-01 | Founder-curated playlists in the content bundle (ordered YouTube IDs + metadata); no app release needed to update | M |
| FR-BHJ-03 | Official YouTube IFrame player in an Android WebView (native Android Player API is deprecated); branding and ads untouched; "Open in YouTube" on every video | M |
| FR-BHJ-04 | Unavailable, private, non-embeddable or "made for kids" videos hidden; a scheduled GitHub Action checks availability with the YouTube Data API (free default quota) and flags them | M |
| FR-BHJ-07 | Privacy policy references Google's; YouTube API compliance audit planned if quota exceeds default | M |
| FR-BHJ-08 | Note on the Bhajan screen that background listening is available for the Gita and Chalisa | M |

vidIQ is the founder's research tool only, not part of the app.

### 9.11 Game: Hanuman runner (FR-GAME) *(capped scope, F-06)*

Working name "Pavan Putra Run": an original side-scrolling endless runner. All art, characters, sound and code are original or CC0 (D-14); nothing is copied from Chrome's dinosaur game or any other title.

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
| FR-GAME-09 *(changed v0.3)* | Art is made in-house (AI-assisted allowed) or CC0, with provenance recorded; the advisor approves character and enemy art before build freeze | M |

**Out:** extra worlds, power-ups, shop, cosmetics, lesson tie-ins, double-jump, high-score sync. Any addition is a scope change needing Senior PM approval. The game uses its own art in both app themes.

### 9.12 Notifications

| ID | Trigger | Timing | Copy (English UI, Hindi scripture) | Pri |
|---|---|---|---|---|
| FR-NOT-01 | Daily verse | Reminder time | "Today's shloka: 'योगः कर्मसु कौशलम्'. Listen to today's lesson" | M |
| FR-NOT-02 | Streak at risk | 19:30 if no act today, streak ≥ 2 | "Keep your 6-day streak going: one mala or one lesson" | M |
| FR-NOT-03 | Guest sign-in | Day 6, day 8, then weekly for 4 weeks, then stop | "Sign in to keep your progress" | M |
| FR-NOT-04 | Tue/Sat Chalisa | Reminder time, replaces daily verse | "It's Tuesday. Listen to the Hanuman Chalisa" | M |
| FR-NOT-05 | Re-engagement | Day 3 and 7 after last open | "Today's shloka is waiting for you" | M |
| FR-NOT-06 | Festival / Ekadashi | Morning | Needs a free panchang source | 1.1 |

**Rules:** max 2 pushes/day; quiet hours 21:30–05:00 except the user's own Brahma muhurta reminder; deep link to the exact next step; per-category toggles; under-18 users get only their own reminder; no words attributed to Krishna. Reminders FR-NOT-01..05 are scheduled **locally on the device** (no server cost, work offline); Firebase Cloud Messaging (free) is used only for founder announcements.

### 9.13 Theme (FR-THEME)

| ID | Requirement | Pri |
|---|---|---|
| FR-THEME-01 | Every screen ships light and dark variants of **Prabhat** (Section 12) | M |
| FR-THEME-02 | Settings › Theme: **Auto (default) / Light / Dark** | M |
| FR-THEME-03 | Auto: light from local sunrise, dark from local sunset, computed on device. Source order: (1) coarse location, if the user enables "Use my location for exact sunrise" in Settings (never asked during onboarding); (2) reference coordinates for the device time zone (A-18); (3) fixed 06:00 / 18:30 | M |
| FR-THEME-04 | Times recomputed daily, on time-zone change and offline; location is used on device only, never sent to the server or analytics | M |
| FR-THEME-05 | Switch happens on app foreground or at the next screen change with a short cross-fade; never mid-lesson card, mid-game or on the Jap screen during a session | M |
| FR-THEME-06 | Both variants meet NFR-A-01 contrast | M |

### 9.14 Content pipeline (FR-CMS) *(new, D-10)*

| ID | Requirement | Pri |
|---|---|---|
| FR-CMS-01 | All content (verses, meanings, lessons, MCQs, quotes, playlists, card backgrounds, audio manifests, level publish dates) lives as versioned JSON and media in a GitHub repository | M |
| FR-CMS-02 | A GitHub Action validates every change: schema; required provenance fields (FR-BOOK-11); licence in the allowed list (11.1); advisor review recorded for meanings, insights, MCQ answers and card text. A failing check blocks merge | M |
| FR-CMS-03 | Roles: author (founder or AI agent) opens a pull request; advisor reviews (in GitHub or a shared review sheet that the founder transcribes); founder merges and publishes | M |
| FR-CMS-04 | Publishing builds a versioned content bundle plus per-chapter audio packs and deploys them to Firebase Hosting; the app checks the bundle version at launch (cheap ETag/manifest check), downloads only changes and keeps the previous bundle if the download fails | M |
| FR-CMS-05 | Quotes, playlists, card backgrounds, new lessons and recordings ship without an app release | M |
| FR-CMS-06 | If Hosting daily transfer nears the Spark cap (13.3), audio packs switch to GitHub Release assets of the content repo via a flag in the bundle manifest | M |

---

## 10. Guest and account data (F-13)

| Aspect | Guest | Signed-in | Under-18 (D-01) |
|---|---|---|---|
| Storage | Device only | Device + Firestore (progress, settings, text notes); voice files on device + Auto Backup | Device only |
| Days 1–7 | Full use | Full use | Full use |
| Day 8 onward | **Locked**: streak, XP and plan progress shown frozen; Saved read-only; new notes need sign-in. Reader, audio, Jap counter, Bhajan and Game stay usable, and activity keeps being recorded locally | n/a | No lock |
| Retention | Kept on device **until sign-in**, then restored to the account (including lock-period activity). Lost only on uninstall or "clear app data", which the guest sheet and FAQ state plainly | Until account deletion (Firestore data deleted at once; backups age out within 30 days) | Until uninstall |
| Analytics | Anonymous device ID after age check | Pseudonymous user ID | None |

The 7 days run from first launch on a monotonic timer checked against server time (HTTP `Date` from the content host) at any connection, so changing the clock does not extend guest mode (QA case).

---

## 11. Content, licensing, audio and runway

### 11.1 Licence policy (F-19, D-07)

| Allowed | Condition |
|---|---|
| Public domain in India | Author/translator/reciter died before 1 Jan 1966 (life + 60 years, A-22), or the work is ancient (Sanskrit/Avadhi originals). Use only the PD text itself, not a modern edition's added notes or typesetting |
| CC0 | Licence stated by the rights holder |
| CC-BY | Attribution shown on the verse, in Credits, and on share cards where the text appears |
| CC-BY-SA | As CC-BY; our adapted version of that text is released under CC-BY-SA too |
| Own work | Written or recorded by the founder, family or AI agent team; recorded voices need a signed one-line release |

**Excluded:** no licence or unclear licence (including GitHub repos without a LICENSE file and scraped datasets); NC or ND licences; "all rights reserved"; text from other apps or websites; YouTube or CD rips; any commissioned or paid translation. When in doubt, exclude and use the next source in D-07's order.

### 11.2 Sources

| Content | Source (in order) | Note |
|---|---|---|
| Gita Sanskrit, Chalisa Avadhi | PD originals, typed or taken from an openly licensed digital edition (e.g. Wikisource) | Text cross-checked by the advisor |
| Hindi meaning (700 shlokas + 40 chaupais) | D-07: PD translation → CC0/CC-BY/CC-BY-SA → own-work meaning from the Sanskrit | Phase 0 week 1–2 source survey decides per book; modern copyrighted translations (e.g. Gita Press, BBT, Divine Life Society, Swami Ramsukhdas) are never used or paraphrased |
| Lesson copy (context, insight, MCQ) | Own work; AI drafts with advisor review | Advisor sign-off before publish |
| Recitation | D-08: founder/family recordings; openly licensed recordings with clear rights-holder licence | Signed release per voice |
| Meaning audio | On-device Android TTS (Hindi) | No files hosted |
| Valmiki (1.2) | Critical editions may carry editorial rights | F-19 check first |
| Game art, card backgrounds, sounds | Own work or CC0 (D-14) | Provenance recorded |
| Fonts | Tiro Devanagari Sanskrit, Noto Sans Devanagari, Noto Sans | SIL Open Font Licence, ₹0 |

**Governance (D-02):** the volunteer content advisor reviews meanings (especially own-work ones), lesson insights, MCQ answers, card text, Sanskrit pronunciation in recordings and the game's Hanuman.

### 11.3 Audio route and quality trade-off (F-19, D-08)

| Layer | MVP route | Coverage at launch | Then |
|---|---|---|---|
| Hanuman Chalisa recitation | Founder/family recording on a phone in a quiet room, cleaned in Audacity (free), line timestamps added by hand | Full Chalisa, bundled | Re-record if beta feedback is poor |
| Gita recitation | Founder/family recordings, plus any openly licensed recordings found in the source survey | Essentials ~40 shlokas + Chapters 1–3 | ~1–2 chapters/week alongside lessons; all 18 by Phase 1.1 end (target, not a gate) |
| Hindi meanings | On-device TTS | All verses | Same |

**Quality trade-off (flagged for founder and Senior PM):**
- Home recordings will sound less polished than studio recitation (room echo, background noise, uneven volume) and may carry pronunciation or metre errors. Mitigation: a 1-page recording guide (quiet room, phone 20 cm away, blanket-lined cupboard, one take per verse), loudness normalisation, and advisor review of pronunciation before publish.
- Hindi TTS sounds robotic, may stress words oddly and quality varies by phone and installed voice. It cannot handle Sanskrit, so meanings only. Some low-end phones may lack the Hindi voice offline (A-24).
- Coverage will be uneven at launch ("Recitation coming soon" on later chapters), which weakens the "listen on walks" use case for P2 until more chapters are recorded.
- Effect on plan: audio adoption target lowered to ≥ 25% (Section 4); beta usability test includes an audio-quality question; if ≥ 30% of beta testers rate recitation "hard to follow", the founder decides whether to re-record or wait for budget (6.4).
- Possible upside: a known family voice may feel personal to the seed network. Not assumed in targets.

### 11.4 Runway

| Item | At launch |
|---|---|
| Gita Essentials | 21 lessons (day-gated, cannot be exhausted early) |
| Full path | Levels 1–3, ~35 lessons |
| Chalisa | 10 lessons + listen-along |
| Reader | 700 shlokas with Hindi meaning (TTS for all), recitation for Essentials + Chapters 1–3 |
| QOTD pool | 60 quotes (2 months) |

A typical user finishes Essentials on day 21 and reaches the end of Level 3 around day 56 at one lesson/day. Producing **≥ 10 lessons/week** after launch adds ~80 lessons by then (to about Level 7) and completes all 18 levels in ~16 weeks. A 3-lessons-a-day user reaches the edge around day 33 and sees FR-PATH-05. With AI agents drafting, the bottleneck is the volunteer advisor's review time (R-10). **Phase 0 exit:** 66 lessons authored and reviewed, pipeline proven at 10/week, every launch item passing the licence check.

---

## 12. Design language (F-18)

**Selected: "Prabhat" (Dawn)**, calm sunrise, modern-minimal, chosen for the strongest legibility on low-end screens.

| Token | Light | Dark |
|---|---|---|
| Background | Cream `#FFF8EE` | Ink `#1E1712` |
| Text | Deep Ink `#2B2118` | Cream `#FFF8EE` |
| Primary | Saffron `#F28C28` | Marigold `#FFB627` |
| Accent | Marigold `#FFB627` | Marigold `#FFB627` |
| Success / jap | Tulsi `#3E8E5B` | Tulsi, lightened as needed for 4.5:1 |

Final dark tints are set by the Design Lead so every pair meets NFR-A-01; mocks of Home, shloka card and Jap in both themes are checked on a real low-end phone in Phase 0 week 1 (a contrast check, not a choice gate). Development builds on design tokens.

**Typography:** shlokas in *Tiro Devanagari Sanskrit*, Hindi in *Noto Sans Devanagari*, UI in *Noto Sans* (all OFL, bundled).

**Considered, not chosen:** "Vrindavan" (playful, illustrated, peacock-blue/teal; lively but busier for 60+ eyes) and "Mandir Sandhya" (reverent, lamp-lit, sandal/maroon; weaker daytime contrast). Not to be revived without a founder decision.

---

## 13. Budget, team and zero-cost stack (F-20) *(new)*

### 13.1 Team

| Role | Who | Cost |
|---|---|---|
| Product owner, publisher, Play account holder | Founder | ₹0 |
| PM, design, development, QA, content drafting | AI agent team (Senior PM, APM, Design Lead, Senior Developer, Senior QA roles) | Outside this budget (A-23) |
| Content advisor | Volunteer named by the founder (D-02) | ₹0 |
| Reciter(s) | Founder and/or family (D-08) | ₹0 |
| Beta testers | Seed WhatsApp groups (≥ 12 needed by Play) | ₹0 |
| Test devices | Family phones, including one borrowed low-end reference phone | ₹0 |

### 13.2 Cost table

| Item | Cost | Status |
|---|---|---|
| Google Play developer registration | **US$25 one-time ≈ ₹2,200–2,600** (exchange rate, card forex markup and any tax at payment) | **Only committed spend** |
| Firebase Spark: Authentication (Google), Firestore, Hosting, Cloud Messaging, Crashlytics, Google Analytics, Remote Config | ₹0 | No billing account attached, so no surprise bills |
| GitHub: code repo, content repo, Actions, Releases | ₹0 | Free plan |
| Fonts (OFL), Android Studio, Audacity, free design tool | ₹0 | |
| Texts, meanings, recordings, art | ₹0 | PD / open / own work (F-19) |
| YouTube IFrame embeds, Data API default quota | ₹0 | |
| Privacy policy and share-link hosting | ₹0 | Firebase Hosting `web.app` |
| Apple Developer Program | Not spent | iOS deferred (6.4) |
| SMS for phone OTP | Not spent | Not built (D-06) |
| Own domain | Not spent | Optional later (~₹800–1,200/yr) |
| Contingency | ≤ ₹7,000 reserved, **spent only with founder approval** | e.g. a second-hand low-end reference phone if none can be borrowed |
| **Total** | **≈ ₹2,200–2,600 committed; ceiling ₹10,000** | |

### 13.3 Free-tier limits and scale ceiling

Spark limits as understood today (A-19; verify in Phase 0 week 1): Firestore 1 GiB stored, 50k reads / 20k writes / 20k deletes per day; Hosting 10 GB stored, ~360 MB/day transfer; Analytics, Crashlytics and FCM free; Cloud Storage not used (A-20).

| Resource | Design budget per DAU | Ceiling |
|---|---|---|
| Firestore reads | ≤ 30/day (offline-first cache, batched sync) | ~1,500 DAU |
| Firestore writes | ≤ 15/day (batched; jap counts written once per session) | ~1,300 DAU |
| Hosting transfer | ≤ 0.5 MB/day average (bundle diffs; audio packs cached; Chalisa bundled) | ~700 DAU, then audio moves to GitHub Releases (FR-CMS-06) |

**Practical ceiling: ~1,000 DAU** on ₹0, well above month-one seed reach (A-15). Rules: the founder checks the Firebase usage page weekly (Spark has no budget alerts); at sustained > 70% of any daily quota the APM raises a scale decision (move to Blaze with a hard budget cap, or optimise). If a quota is hit, the app keeps working offline and retries the next day; no data is lost.

---

## 14. Non-functional requirements

**Platform and performance**
- NFR-P-01 *(changed v0.3)*: Android 8.0+ only in this phase; stack chosen by the Senior Developer with the game engine in mind and without paid SDKs or licences. A cross-platform stack is allowed but iOS is not built.
- NFR-P-02: Cold start to interactive Home ≤ 3 s on the reference low-end device, ≤ 2 s on mid-range.
- NFR-P-03: Install ≤ 40 MB, including game (≤ 8 MB) and bundled Chalisa audio (≤ 6 MB).
- NFR-P-04: Jap tap-to-count ≤ 50 ms; card transition ≤ 100 ms; voice recording starts ≤ 300 ms after tap; TTS meaning starts ≤ 1.5 s after tap on the reference device.
- NFR-P-05: Patchy networks: retry with backoff, cached content instead of spinners longer than 3 s, WebP images, ≤ 5 MB/day typical data excluding audio packs.
- NFR-P-06: Peak memory ≤ 250 MB on 3 GB devices; ANR rate inside Play vitals limits.

**Offline:** NFR-O-01: Jap, Game, Chalisa (text + audio), cached lessons and audio, Gita Reader text, TTS meanings (when a Hindi voice is installed), Saved, notes (incl. recording), today's share card, local reminders and theme switching work offline. Online only: Bhajan, sign-in, sync, uncached audio packs. NFR-O-02: offline progress queues and syncs; completions are unioned, the streak is recomputed from timestamps, settings are last-write-wins, text notes never overwrite (both versions kept on conflict).

**Cost** *(new)*
- NFR-C-01: No component may require a billing account, paid SDK or paid API. Any new dependency lists its cost and free-tier limit in the PR.
- NFR-C-02: Stay within the per-DAU budgets in 13.3; the QA plan measures reads, writes and transfer per typical day on a test account.
- NFR-C-03: Hitting a free-tier limit degrades to offline behaviour, never to a crash or data loss.

**Language and Devanagari**
- NFR-L-01: Bundled fonts; correct conjuncts, reph, nukta, chandrabindu, visarga, avagraha and dandas.
- NFR-L-02: QA matrix of 50 difficult shlokas on Samsung, Redmi, Vivo/Oppo/Realme and Pixel at 200% scale, in both themes (using family devices; gaps covered by the Android emulator and Firebase Test Lab's free daily quota).
- NFR-L-03: UI strings externalised (English); content stored per language field (`sa`, `hi`, `awa`, `en`) so separate regional apps can reuse it.
- NFR-L-04: Language tags for screen readers; never break inside a pada.

**Accessibility for older users**
- NFR-A-01: Scripture and meaning text contrast ≥ 7:1 and all other text ≥ 4.5:1, in both themes. Touch targets ≥ 56 dp (primary ≥ 64 dp).
- NFR-A-02: Body text ≥ 18 sp; OS font scale up to 200% without truncation.
- NFR-A-03: One primary action per screen; no swipe-only or hidden gestures; predictable Back.
- NFR-A-04 *(changed v0.3)*: No required free text anywhere (Google sign-in needs no typing); voice notes offered wherever notes are.
- NFR-A-05: TalkBack labels everywhere; jap count announced every 10 and at mala; reduce-motion disables celebrations.

**Security and reliability:** NFR-S-01: TLS 1.2+, tokens in Keystore, notes encrypted at rest, Firestore security rules restrict every document to its owner (rules tested in CI with the free emulator). NFR-S-02: ≥ 99.5% crash-free sessions; no own servers, so availability follows Firebase, and every core feature works offline when Firebase is unreachable.

**Privacy (DPDP Act 2023 and Rules 2025)**
- NFR-PR-01: Itemised consent notice at sign-in in English and Hindi (a legal notice, so the English-only UI rule does not apply).
- NFR-PR-02: Collect name and email from Google (name optional to display), progress and the user's own notes. Microphone only while recording a voice note. Coarse location only if opted in for sunrise times, used on device. No contacts, no phone number. Sharing uses the OS intent; WhatsApp data is never read.
- NFR-PR-03: Age check before analytics (FR-AGE-01); under-18 rules per D-01; the game collects nothing from anyone.
- NFR-PR-04: In-app access, correction and erasure, including text notes; voice notes are deleted on device and drop out of Auto Backup; purge within 30 days; grievance contact (founder's email).
- NFR-PR-05 *(changed v0.3)*: DPDP self-assessment checklist (D-12) completed and filed in Phase 0; breach process documented; privacy policy hosted free on Firebase Hosting. Play data-safety label covers referral attribution, microphone, optional location and Google sign-in data. Paid counsel review deferred (6.4).

---

## 15. Analytics (MVP)

Free Google Analytics for Firebase. Events start only after an adult age answer and consent; none carries note text, audio or location; nothing from the game (D-03).

`app_open` (source: organic / push / share_link) · `auth_choice` (google / guest), `sign_in_completed` (was_guest, was_locked) · `guest_locked` · `onboarding_step_completed` · `plan_day_completed`, `lesson_completed` (ids, duration, quiz_score) · `streak_updated`, `streak_broken` (length, qualifying_act) · `audio_play`, `audio_complete` (track, **kind: recitation / tts_meaning**, background, cached) · `tts_voice_missing` · `qotd_viewed`, `qotd_shared` (quote, surface, target, format) · `install_attributed` (referral_code, quote) · `verse_bookmarked`, `note_added` (type text / voice / both, duration bucket) · `jap_session` (mantra, malas) · `bhajan_play`, `bhajan_unavailable` · `theme_applied` (mode, source) · `credits_viewed` · `push_permission`, `push_opened` · `settings_changed`, `account_deleted`.

---

## 16. Risks

| ID | Risk | L / I | Mitigation |
|---|---|---|---|
| R-01 *(changed v0.3)* | Not enough PD or openly licensed Hindi meanings of acceptable quality; licence evidence hard to prove | High / High | D-07 fallback to own-work meanings from the Sanskrit; per-item provenance; CI blocks unlicensed items; source survey in Phase 0 week 1–2 |
| R-02 | Game delays launch (SPM: 25–35% of effort) | High / High | Hard cap (9.11); separate agent track from Phase 0; in-house/CC0 art from week 1 |
| R-03 | Religious sensitivity (Hanuman, gamified scripture, amateur recitation) | Med / High | Advisor sign-off on art, meanings and pronunciation; respectful run end |
| R-04 | Share loop underperforms or feels like spam | Med / High | Quality cards, no chain copy; weekly K-factor review; bundle-editable designs |
| R-05 | Attribution gaps (no Dynamic Links; Status links) | Med / Med | Install Referrer + free web.app link; printed URL; Phase 0 spike |
| R-06 *(changed v0.3)* | Home-recorded recitation and Hindi TTS feel low quality; uneven coverage | High / Med | Recording guide, normalisation, advisor check; lowered KPI; beta audio question; re-record or budget decision (11.3) |
| R-07 | Low-end performance, Devanagari bugs | Med / High | Borrowed reference device; bundled fonts; test matrix |
| R-08 | Locked guests lose data by uninstalling | Med / Med | Plain warning; persistent banner; one-tap Google sign-in |
| R-09 *(changed v0.3)* | DPDP compliance without paid counsel (tracking before age known, children on shared phones, voice data) | Med / High | Age check before SDKs; game collects nothing; voice stays on device; self-assessment; counsel when budget exists |
| R-10 | Content production bottleneck, now the volunteer advisor's review time | High / High | Runway plan (11.4); AI drafts; review batches; 10 lessons/week |
| R-11 | YouTube: no background play, takedowns | High / Med | Scheduled availability check; own audio for background listening |
| R-12 *(changed v0.3)* | Seed network saturates; older users pick the wrong Google account or deny mic permission | Med / Med | Satsang and temple groups in 1.1; FR-AUTH-07 hint; family-helper setup; text fallback |
| R-13 *(changed v0.3)* | Free-tier limits reached or pricing changes; accidental billing | Med / Med | No billing account; per-DAU budgets (13.3); weekly usage check; offline degradation; GitHub Releases fallback for audio |
| R-14 *(new)* | Founder is a single point of failure (Play account, publishing, advisor liaison, recording) | Med / High | Credentials in a password manager with a named family backup; publishing steps scripted and documented |
| R-15 *(new)* | Own-work AI-drafted meanings are inaccurate or echo copyrighted translations | Med / High | Draft from Sanskrit only, never from a copyrighted translation; advisor review of every meaning; corrections ship via bundle |
| R-16 *(new)* | Sunrise estimate off by up to ~45 min via time zone | Med / Low | Optional exact location; manual override |

---

## 17. Assumptions

| ID | Assumption |
|---|---|
| A-01 | KPI targets are benchmarks to re-baseline after 4 weeks; MVP is free with no ads; India only |
| A-07 *(changed v0.3)* | If a cross-platform stack is chosen, iOS can follow later without a rewrite; not committed |
| A-09 | "Mentor-style" = Krishna's words quoted as guidance plus a greeting in our own voice |
| A-14 | WhatsApp has no public API to post straight to Status; "My status" is one tap inside WhatsApp's picker. Clickable Status-caption links are not guaranteed, hence the printed URL. Verified in a Phase 0 spike |
| A-15 | The seed network reaches 200–500 people in month one; beta is recruited from it |
| A-16 | "UI in English" covers tabs, buttons, settings and push framing; quoted shlokas and meanings stay Hindi/Sanskrit |
| A-18 | Time-zone sunrise fallback uses one reference point per zone (Asia/Kolkata → about 21°N 79°E) |
| A-19 *(new)* | Firebase Spark limits are as listed in 13.3, Google sign-in is free on Spark, and Spark's phone-auth SMS allowance is too small to rely on. Verified on Firebase's pricing page in Phase 0 week 1 |
| A-20 *(new)* | Cloud Storage for Firebase needs the Blaze (billing) plan for new projects, so it is not used; verified in Phase 0 week 1. D-09 stands either way |
| A-21 *(new)* | New personal Play developer accounts must run a closed test with ≥ 12 opted-in testers for ≥ 14 consecutive days before production access; verified at registration |
| A-22 *(new)* | Indian copyright lasts the author's life + 60 years from the following 1 January, so translators who died before 1 Jan 1966 are PD in India in 2026–27; distribution is India only |
| A-23 *(new)* | AI agent tooling costs are covered by the founder's existing arrangements and are outside the ₹10,000 product budget |
| A-24 *(new)* | Most target phones have Google's speech engine with a Hindi voice (installed or one download away); checked on the reference device in Phase 0 |
| A-25 *(new)* | Virtually every Play-enabled phone in the target group already has a Google account signed in |
| A-26 *(new)* | Android Auto Backup allows 25 MB per app to the user's Google Drive and is on by default for most users |

---

## 18. Open questions (genuinely open)

| ID | Question | Owner | Needed by | If unanswered |
|---|---|---|---|---|
| Q-05 | Final app name (founder's suggestion "Bhakti Mart" under review) and trademark search. Research: `/home/user/gita-app/docs/App_Name_Options.md` | Founder | Before the Play store listing is submitted for closed testing (the listing name, web.app site and share-card text depend on it) | Closed beta runs under the working title; package ID is name-neutral (D-13), so no rework |

No other questions are open. Choices forced by F-19 and F-20 are adopted as defaults D-06..D-14, which the founder may override at sign-off.

Closed in v0.3: Q-01 (by F-17), Q-02 (by F-18), Q-03 licensing route (by F-19), Q-04 budget and team (by F-20). Closed in v0.2: guest policy (F-13), UI language (F-14), dark mode (F-15), under-18 (D-01), lineage (D-02), game data (D-03), and all v0.1 questions.

---

## 19. Release phasing

Durations are APM estimates pending Senior Developer sizing. Phase 0 runs as parallel tracks, not a sequential gate (F-10). Cash spend is shown per phase.

| Phase | Duration | Deliverables | Exit criteria | Spend |
|---|---|---|---|---|
| **Phase 0: Setup** | 3–4 weeks | Sign-off; Play personal developer account (D-13); Firebase project on Spark with no billing account; code and content repos with licence-checking CI; verify A-19..A-21, A-24; **source survey** of PD/open meanings and recordings (weeks 1–2); advisor and reciter(s) named (week 1); Chalisa + Essentials recorded with releases; Prabhat mocks contrast-checked; game art in-house/CC0; 66 lessons authored; share/attribution spike; DPDP self-assessment; privacy policy published | Every launch item passes the licence check; 10 lessons/week pipeline; share spike passes on 3 OEM devices; Firebase usage on a test day within 13.3 budgets | ≈ ₹2,200–2,600 (Play fee) |
| **Phase 1: Build (Android)** | 8–10 weeks | All M requirements; content pipeline (9.14); game on its own track | Devanagari matrix and low-end device pass, both themes; crash-free ≥ 99.5% | ₹0 |
| **Closed beta** | ≥ 14 consecutive days (Play requirement) | 100–300 users from the seed WhatsApp groups via Play closed testing; at least 12 stay opted in throughout | D7 ≥ 15%; weekly share rate ≥ 20%; no Sev-1; usability test with 5 users aged 60+ (incl. voice notes, Google sign-in, audio quality question) | ₹0 |
| **Launch** | n/a | Play listing (English, with Hindi description) under the final name if Q-05 is decided; seed share wave. Ram Navami / Hanuman Jayanti 2027 is an opportunity, not a gate | n/a | ₹0 |
| **Phase 1.1** | +6–8 weeks | Section 6.2, led by Sundar Kand and more recorded chapters | D30 ≥ 12%; K-factor rising; still within Spark | ₹0 |
| **Phase 1.2 / 2** | +6 weeks / TBD | Section 6.3; items in 6.4 only when budget exists | Set in later PRDs | TBD |

**Engineering and QA review:** the SPM review §6 checklists apply. v0.3 adds: Google-only sign-in and account picker cases, TTS meaning playback (with and without a Hindi voice, in background), uneven recitation coverage, voice notes on device with Auto Backup restore, the licence-checking CI, Firestore rules tests, per-DAU quota measurement, and the GitHub Releases audio fallback. v0.2 items remain: guest lock and merge, sunrise calculation and theme switching (both themes in the Devanagari matrix), WhatsApp intent and attribution without Dynamic Links, background audio, and the separate game track's estimate.

---

## 20. Traceability

| Founder input | Covered in |
|---|---|
| R1 splash, sign-in, guest policy | 9.1, 10, F-13, D-06 |
| R2 Home: streak, levels, QOTD | 9.3, 9.4 |
| R3 books, Gita source, licensing | 9.6, 11, F-01, F-17, F-19 |
| R4 English UI, Hindi scripture, other-language apps separate | 6.5, 14, F-14 |
| R5 Naam Jap; R6 Bhajan, vidIQ | 9.10 |
| R7 Hanuman runner | 9.11, F-06, R-02, D-14 |
| R8 design languages | 12, F-18 |
| R9 Store | Removed (F-08) |
| R10 nav, QOTD placement | 8, F-12 |
| F-03 / F-19 audio, F-04 share, F-05 Essentials | 9.8, 11.3; 9.9 and 7; 9.4 |
| F-07 older devotees; F-14 voice notes; F-15 auto theme | 5, 14; 9.7, D-09; 9.13 |
| F-17 text removal | 2.1, 6.5, 9.6 (FR-BOOK-01), 18 (Q-01 closed) |
| F-18 Prabhat | 12, 9.13 |
| F-19 free/open content and audio | 11.1–11.3, FR-BOOK-11/12, FR-AUD, FR-CMS-02, D-07, D-08 |
| F-20 budget, team, Android only, free tiers | 13, 6.4, D-06, D-09..D-13, NFR-C, 19 |
| F-21 app name | 0, 18 (Q-05), D-13 |
