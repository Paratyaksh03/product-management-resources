# Senior PM Review: BRD v0.3 and App Name Options

| Field | Value |
|---|---|
| Reviewing | `docs/BRD_v0.3.md`, `docs/App_Name_Options.md` (APM, 10 Nov 2026) |
| Continuity | `docs/SPM_Review_v0.1.md` |
| Reviewer / date | Senior PM, 10 Nov 2026 |
| For | Founder (sign-off), then Senior Developer and Senior QA |

---

## 1. Sign-off verdict: READY WITH FIXES

v0.3 is decision-complete, honest about the zero-budget trade-offs, and traceable. My v0.1 concerns are resolved or overruled by the founder with clear eyes: guest lock (done), Garuda Purana (removed, which is cleaner than my Reader-only proposal), Essentials-first, one streak, audio in MVP, WhatsApp share. I accept the game at launch (F-06) as a founder call, with its cost made explicit below.

**Conditions for hand-off:**
1. Items M1-M4 below are fixed in the document **before** the Senior Developer and Senior QA start (an hour of APM work, plus one founder decision on D-07).
2. Items M5-M12 become named Phase 0 week 1 tasks with owners, not open questions.
3. The founder confirms the advisor can actually do the review load (M4). This is the real critical path, not the code.

---

## 2. Must-fix list

| # | Fix | Owner | When |
|---|---|---|---|
| M1 | Rename the seven "CMS" references (FR-CMS-01..06 and the 9.14 module tag, plus cross-refs in 13.3 and 20) to `FR-PIPE`, so nobody builds or prices a hosted CMS against D-10 | APM | Before hand-off |
| M2 | Encryption vs Auto Backup conflict: voice files and local DB "encrypted at rest" with Keystore keys will not decrypt on a restored phone (keys do not back up); use app-private storage plus device encryption for backed-up files, or exclude encrypted stores from backup | APM (wording), Senior Dev (design) | Before hand-off |
| M3 | Add "no Cloud Functions" to NFR-C-01: the `/s/<code>` redirect must be a static Hosting page with client-side JS, because Functions need Blaze | APM | Before hand-off |
| M4 | D-07 decision (see section 3): no AI-written meaning is published without a named human reviewer who reads Sanskrit; Reader shows only reviewed meanings; CI enforces the reviewer field | Founder decides, APM writes | Before hand-off |
| M5 | Verify Spark limits (Firestore 50k reads / 20k writes per day, Hosting 10 GB / ~360 MB per day), Cloud Storage needing Blaze, and phone-auth SMS on Spark against Firebase's pricing page today | Senior Dev | Phase 0 week 1 |
| M6 | Verify the 12 testers / 14 consecutive days closed-test rule at registration; recruit **25+** testers (expect drop-off among 60+ users), and give them a one-tap opt-in link with a family helper on call | Founder, Senior QA | Phase 0 week 1 |
| M7 | Zero-cost audio quality bar: loudness normalised (about -16 LUFS), no audible hum or echo, advisor pronunciation pass, then a 5-person listening test in the mother's group before Phase 0 exit; fail means re-record, not ship | Founder (recording), Senior QA (bar) | Phase 0 exit |
| M8 | Age check must precede Crashlytics and any Firebase SDK init, or the FR-AGE-01 acceptance ("no third-party SDK call leaves the device") fails in QA | Senior Dev, Senior QA | Build |
| M9 | Add the Play account-deletion web URL (a page on the free `web.app` site) and an accurate data-safety form; both are store-review blockers | APM, Founder | Phase 0 |
| M10 | Confirm the current Play target-API requirement for new apps and set `targetSdk` to match | Senior Dev | Phase 0 week 1 |
| M11 | Game: separate estimate in week 1 and a written feature freeze date; because it blocks launch (F-06), its slip moves the launch date | Senior Dev | Phase 0 week 1 |
| M12 | Spike the YouTube IFrame player inside an Android WebView on 3 OEM phones (embed configuration errors are common in WebViews) before committing the Bhajan tab estimate | Senior Dev | Phase 0 week 1 |

---

## 3. Defaults D-06 to D-14

| ID | View | Note |
|---|---|---|
| D-06 Google sign-in + guest | **Agree** | Right call at ₹0; FR-AUTH-07 hint is a good touch for shared family phones |
| D-07 meaning source order | **Agree, with a hard condition** | AI-written meanings need **human** review on every verse by an advisor who reads Sanskrit (a Shastri, Sanskrit teacher or pandit is enough; a paid scholar is not needed). Add a second reviewer for the ~40 Essentials shlokas, the Chalisa and the 60 QOTD quotes, because those go out on WhatsApp with our name on them. Label them "Meaning: app team, reviewed by <name>". An AI model has read the copyrighted translations, so "from the Sanskrit only" cannot be fully proved; the reviewer should flag any meaning that reads like a known edition |
| D-08 audio route | **Agree** | Add the M7 quality bar. A family voice reciting may be the seed network's favourite feature; test it, do not assume it |
| D-09 voice notes on device | **Agree** | Fix M2. Copy must not promise restore: Auto Backup runs only on Wi-Fi while charging, and restores only at new-phone setup |
| D-10 Git pipeline, no CMS | **Agree** | Fix M1. Sheet-to-GitHub transcription by the founder is fine at 10 lessons/week, not beyond |
| D-11 `web.app` share links | **Agree** | Fix M3. Pick the site name right after the name test so cards are printed once |
| D-12 DPDP self-assessment | **Agree for this scale** | Revisit at 1,000 DAU or the first complaint, whichever is first |
| D-13 personal Play account | **Agree** | Use a dedicated email, not a personal one, because it is public; keep the package ID neutral |
| D-14 in-house / CC0 art | **Agree** | Record the AI tool and confirm its terms allow commercial use; no imitation of Amar Chitra Katha, Gita Press or any named artist's style; advisor approves Hanuman |

---

## 4. App name review

**My ranking**

1. **Roz Bhakti**: broad enough for the Gita, the Chalisa, Jap and Sundar Kand; names the daily habit itself; clean search results. Risk: many Hindi speakers say and type "Roj", so the test must check spelling.
2. **Prabhat Path**: the best WhatsApp story (it names the suprabhat moment) and it matches the Prabhat design. Risks: "Path" vs "Paath", and it sounds morning-only.
3. **Sumiran**: the most devotional and distinctive name, but the spelling varies (Simran, Smaran), so it loses on typing.
4. **Gita Roz**: clear, but narrow and unprotectable.
5. Nitya Path, Bhakti Path, Shubh Path, Bhakti Setu: generic or close to existing brands.
6. Do not use: Gita Saathi, Diya and Daily Satsang (existing apps), and Bhakti Mart.

**On "Bhakti Mart", for the founder.** The instinct behind it is good: "Bhakti" is the right word, and short, familiar names work for this audience. But "Mart" means shop to everyone in India (D-Mart, JioMart). The app sells nothing, and you removed the Store yourself (F-08). Picture your mother's friend receiving a sunrise shloka card that says "Bhakti Mart" at the bottom. It reads like an advert, and in family groups adverts get ignored or muted. That hurts the one growth loop the plan depends on. Play would also show it next to puja-shopping apps. My advice is to keep "Bhakti" and drop "Mart". Roz Bhakti does exactly that.

**Should "Gita" be in the brand? No: put it in the title tail.** The APM cites the Supreme Court's holding that a holy book's name cannot be owned as a trademark (Lal Babu Priyadarshi v Amritpal Singh). That case concerned "Ramayan", but the principle reads across to the Gita. A Gita brand is unprotectable, sits among dozens of "Daily Gita" apps, and goes stale when Sundar Kand ships. Search reach comes from the Play title instead: "Roz Bhakti: Gita & Chalisa" (26 characters). The legal point is the APM's citation; neither of us has had it checked by counsel.

**Final recommendation: test Roz Bhakti and Prabhat Path** with 5-8 people in the mother's WhatsApp group. Send a voice note that says each name once, then ask them to type it into Play search from memory. Record the spellings they use, which name they remember the next day, and which one they would be happy to see on a card they forward.

**Manual checks the founder must do (the APM's searches were blocked):**
- **Play Store** on an Indian phone: search each name exactly, plus the variants (Roj Bhakti, Prabhat Paath), and note any devotional app in the first two screens.
- **Registrar** (any registrar's free search): .com and .in for both names. Also confirm that `<name>.web.app` is free in the Firebase console, because that is the one we will actually use at ₹0.
- **IP India public search** (tmrsearch.ipindia.gov.in): wordmark and phonetic search in **Class 9** (apps) and **Class 41** (education, religious instruction), and Class 35 if Bhakti Mart stays in play. Screenshot the results. Filing is optional, about ₹4,500 per class for an individual (see Q3).

---

## 5. Founder questions

1. **Advisor capacity.** About 700 Hindi meanings (if no public-domain source is found), 66 lessons, pronunciation checks and the game art all need your volunteer advisor before launch. Can they give about 6-8 hours a week for 3-4 months? If not, will you accept the Reader launching with reviewed chapters only (Essentials, Chapters 1-3 and the Chalisa) and the rest added weekly?
2. **Game vs date.** The game must ship at launch. If it is the last item not ready, do you confirm the whole launch waits for it, possibly missing the Ram Navami / Hanuman Jayanti window?
3. **Trademark spend.** Do you want to file a Class 9 trademark for the chosen name (about ₹4,500 from the contingency), or launch unfiled and revisit at traction?
