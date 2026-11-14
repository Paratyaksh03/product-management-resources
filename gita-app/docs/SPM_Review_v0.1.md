# Senior PM Review: BRD v0.1 "Gita App"

| Field | Value |
|---|---|
| Reviewing | `docs/BRD_v0.1.md` (APM, 9 Nov 2026) |
| Reviewer | Senior PM |
| For | Founder (decisions), then Senior Developer and Senior QA |
| Date | 9 Nov 2026 |

---

## 1. Verdict

**Not ready for PRD or tech review yet. It needs one more revision (v0.2) after the founder answers Section 5.** The BRD is thorough, traceable and honest about risk. The problem is scope: it commits to five modules, a custom game, three design systems and about 190 lessons in a 10–12 week build, and the content and licensing budget is still unknown. Four things must change before engineering estimates mean anything:
1. Replace the 7-day guest *wipe* with a 7-day *lock*.
2. Move the game out of the MVP.
3. Make licensing and audio a Phase 0 gate with a budget.
4. Remove Garuda Purana from the gamified paths.

---

## 2. Decisions for the founder (ranked by impact)

| # | Type | Item | Why (retention / cost / risk) | Recommendation |
|---|---|---|---|---|
| 1 | CHANGE | **7-day guest wipe → 7-day lock** (§8.1 FR-AUTH-05, §11) | Deleting a 7-day streak is the most hostile moment in the product. It also lands on the same day as the 7-day streak milestone (§8.3). It will produce 1-star reviews ("app deleted my progress"), and it goes against the BRD's own "facilitator" guardrail (§6). A lock still gets the conversion pressure you want without the destruction. | Keep the 7-day trial. On day 8, freeze streak, XP and saved items behind "Sign in to continue your streak". Keep the data on the device for 30 more days, then delete it. Reading, Jap and Bhajan stay open. Track conversion on day 8 and on day 30. |
| 2 | REMOVE-DEFER | **Hanuman runner game out of MVP → Phase 1.1** (§8.8) | It is probably 25–35% of build effort: original art, 60 fps on low-end Android, a game engine inside a content app. It does not drive the reading habit (the north-star metric ignores it). It is the feature most likely to bring in under-18 users, which triggers DPDP children's-data duties. It also adds R-02 sensitivity reviews to the critical path. | Ship the MVP with 4 tabs. Launch the game in 1.1 as a re-engagement event with a "Hanuman Jayanti update" push. Write the game brief and art direction now so 1.1 is not delayed. |
| 3 | ADD | **Licensing + budget as a hard Phase 0 gate** (§12, R-01) | Open Gita datasets mostly bundle copyrighted translations (Gita Press, BBT, Ramsukhdas, Sivananda). One takedown means a store removal right at launch. Critical-edition Sanskrit texts (for example the BORI Valmiki) may also carry editorial rights. | Budget for commissioned Hindi and English meanings for the 700 Gita shlokas and the Hanuman Chalisa. Make per-verse provenance metadata an **M** requirement. AI drafts are allowed only with signed scholar review. No content enters the CMS without a source licence on file. |
| 4 | CHANGE | **Garuda Purana: no gamified path, Reader-only** (§8.4, §5.2) | It is traditionally read during the 13 days after a death, and many families consider reading it at other times inauspicious. Its hell-and-punishment content is a poor beginner habit and a fear-based hook (R-02). Adding streaks, XP and quizzes to it would look tone-deaf, and it is exactly the kind of thing that goes viral for the wrong reasons. | Keep it in the library because you asked for it, but position it as a respectful *"Shraddh / mourning companion"*: Reader plus audio, no XP, no streak, no quiz, an advisor-written introduction, and never used in QOTD or push. Give its 1.1 path slot to **Sundar Kand** (from Ramcharitmanas). |
| 5 | ADD | **Audio recitation in MVP for the Gita and the Hanuman Chalisa** (§5.3 puts it in Phase 2) | In YouVersion, audio removes the most friction (Hooked ch. 7). It serves P2, P3's children and low-literacy users. **Audio we own can play in the background, which YouTube embeds cannot (R-05).** A Chalisa recitation you own also fixes the most-requested Bhajan use case. | Commission one Sanskrit reciter for the 700 Gita shlokas (verse-level files) and one Hanuman Chalisa recording. Stream it and cache the current level. Defer the other texts. |
| 6 | ADD | **WhatsApp share of a QOTD or shloka image in MVP** (§5.2 has it in 1.1) | In India the morning "suprabhat" image on WhatsApp and Status is the dominant devotional growth loop. Without it the MVP has no Tribe reward and no viral loop (§6). It costs little to build. | Add a 1-tap "Share to WhatsApp / Status" image card with a deferred deep link and install attribution in MVP. Add a "share my streak" card. Measure the K-factor. |
| 7 | CHANGE | **Gita path: start with a "Gita Essentials" plan, not Chapter 1** (§9) | Level 1 is 47 shlokas of Arjuna's despair and lists of warriors. That is the weakest week-1 content in the book, exactly when D7 is decided. The full 18-level path is right for completionists but wrong as the default start. | Default new users to a **21-day "Gita Essentials"** plan (about 40 famous shlokas, for example 2.47, 2.20, 3.21, 4.7–8, 6.5, 18.66). Offer "Read the full Gita (18 levels)" as the second path. Keep the 18 chapter-levels and compress Chapter 1 into 3–4 lessons. |
| 8 | CHANGE | **One "devotion streak" (lesson OR 1 mala OR 1 Chalisa recitation)** (§8.3, Q-04) | With a lessons-only Home streak, Ramesh ji (P2), who does jap every day, sees a broken streak, which is demotivating. Two streaks split the habit. The BRD's own north-star metric already combines them. | One Home streak counts any qualifying devotional act. The breakdown lives in the streak calendar. Free Reader reading still does not count, to stop farming. |
| 9 | ADD | **Sankalp (vow) plans** | Sankalp is a native Hindu commitment device: 40-day Chalisa, 11 malas for 21 days, the Gita in 18 days. It is stronger investment (Hooked) than generic streaks, and the Hanuman Chalisa needs one anyway, since its path ends after 10 lessons. | MVP: 3 preset sankalps (40-day Chalisa, 21-day jap, 21-day Gita Essentials), with a completion screen and a shareable card. Custom sankalps come in 1.1. |
| 10 | CHANGE | **Reminders on sandhya and weekday rhythms** (FR-ONB-03, §10) | Times like "Lunch 13:00" are generic. Prayer times (Brahma muhurta about 5:00, pratah sandhya at sunrise, sandhya aarti about 19:00) are *existing* internal triggers, which is the strongest kind. The weekday deity association (Tuesday/Saturday Hanuman, Monday Shiva) is free relevance. | Presets: Brahma muhurta / Sunrise / Evening aarti / Custom, with sunrise taken from a city picker and no GPS (keeps NFR-PR-02). Add Tuesday/Saturday Chalisa nudges. Ekadashi comes in 1.1 and needs a panchang data source. |
| 11 | CHANGE | **DPDP: age gate before any tracking; 18+ accounts** (NFR-PR-03, §11, §15) | The BRD gates age only *at sign-in*, but guests are tracked by device ID before their age is known. A "kids-safe guest mode" (Q-13) plus a 7-day wipe means children lose progress every week. The DPDP Rules' main obligations phase in around the time we launch. | Ask a neutral age question (year of birth) at first launch, before analytics initialises. Under-18: no behavioural analytics and no push marketing; data stays on the device with **no expiry**. Accounts are 18+ until we fund a parental-consent flow. Get Indian privacy counsel sign-off in Phase 0. |
| 12 | CHANGE | **Meaning language chosen at onboarding** (FR-SPL-05, A-08) | With English meaning "default off", P1 and P3 (English-first, the diaspora segment with higher future Store value) see only Sanskrit and Hindi. The first impression for them is "not for me". | Add one onboarding question, "Show meanings in: Hindi / English / Both". Sanskrit always shows. The splash follows the same setting. This still matches what you asked for (Hindi scripture, English UI). |
| 13 | CHANGE | **One design language plus dark mode** (§13, Q-11) | The APM's "A + B illustrations + C as dark theme" is in practice three systems to build, QA and keep consistent. You asked for 2–3 *options*, not 2–3 shipped themes. | Choose **A "Prabhat"** as the system and make its dark mode warm and lamp-lit (borrowing from C). Use B's style only inside the game in 1.1. Test A against C in a 20-user preference test during Phase 0. |
| 14 | CHANGE | **Splash: no forced 2.5 s** (FR-SPL-04) | A forced 2.5 s on every cold start becomes friction for daily users. It also conflicts with NFR-P-02 (≤ 2.5 s to an interactive Home). | Show the full mentor splash on the first open of each day. Later opens skip it at once, and the quote stays on Home. Treat the greeting as a reward, not a gate. |
| 15 | ADD | **Realistic launch moment: Ram Navami / Hanuman Jayanti 2027** (§20) | Gita Jayanti (§20) is not reachable: Phase 0 + build + beta is about 17–21 weeks, which lands in March–April 2027. Hanuman Jayanti fits the Chalisa, the sankalp and (in 1.1) the game. | Plan the launch for the Ram Navami to Hanuman Jayanti window in 2027 (confirm dates against a panchang), and aim the 1.1 game drop at it if the MVP slips. |
| 16 | REMOVE-DEFER | **Family / sangha features → Phase 2, but design the data model now** (§5.3) | P3's "family use" is real, but groups add moderation, invites and (with children) DPDP work. WhatsApp groups already are the sangha. | MVP: share a streak or sankalp card to a WhatsApp group (#6). Phase 2: a "Parivar" household of up to 6 with shared sankalps. Ask engineering to keep the account model household-ready. |
| 17 | CHANGE | **Bhajan tab: keep it lean, close the YouTube compliance gaps** (§8.7) | It is low cost and useful, but the BRD misses some terms: a YouTube API Services compliance audit if quota goes above the default, a privacy policy that references Google's, handling of "made for kids" videos, and the Android WebView IFrame route (the native Android Player API is deprecated). Phase 2 Store placements next to embeds need checking against the terms. | Keep it in MVP. Add these as M acceptance criteria. Plan your own or licensed bhajan audio as the long-term answer to background play. vidIQ stays a research tool only (as the BRD says). |
| 18 | CHANGE | **Phase 1.1 order: Ramcharitmanas (Sundar Kand first), then Valmiki** (§5.2) | Three new paths in 6–10 weeks is not realistic given R-11. Ramcharitmanas is P2's daily text and the biggest text in the Hindi belt. Valmiki's Uttara Kanda has sensitive episodes that need advisor time. | 1.1 adds Sundar Kand, then the rest of Ramcharitmanas. 1.2 adds Valmiki Essentials. Garuda Purana in Reader form (#4) can come whenever it is ready. |
| 19 | REMOVE-DEFER | **Store stays Phase 2, affiliate first, with no health claims** (§16) | Agreed on phasing. Missing from the BRD: Rudraksha listings often make medical or astrological claims, which brings consumer-protection and ASCI misleading-claims risk on top of authenticity. | Phase 2 only. Start with affiliate. Collect demand now with a "Puja items — interested?" card. No therapeutic claims in any copy. Never show Store content inside lessons or next to Garuda Purana. |
| 20 | CHANGE | **Rank names** (§9.2, Q-09) | Calling someone "Jnani (Wise)" for earning 10,000 XP will strike devout users as presumptuous. | Use journey-based names (for example Yatri → Sevak → Sadhak → Bhakt) or neutral "Level N" titles, approved by the advisor. |

---

## 3. What the BRD got right

- **Traceability and discipline:** FR IDs, assumptions, open questions and a founder-requirement map (§21). This is the right foundation.
- **Reader is never gated** (§9.3 rule 5). The path gates only the gamified progress, never access to scripture. This is the most important trust decision in the document.
- **QOTD on Home rather than as a 6th tab** (§7.2). The reasoning is right, and I support it.
- **Hanuman Chalisa as the 5th text** (§8.4). It has high reach, a quick win and synergy with the game. Sundar Kand is correctly treated as a sub-path.
- **Realistic MVP content** (2 full books, Levels 1–6, R-10 and R-11 named).
- **Licensing risk called out clearly** (§12, R-01), including "an open repo does not grant rights it does not hold".
- **Respectful game rules** (FR-GAME-05: no harm to Hanuman; FR-GAME-09: no ads or IAP).
- **Ethics guardrail** (§6), the push cap, Devanagari rendering NFRs (§14.3) and wrong answers never blocking completion (FR-LES-09).

---

## 4. Gaps and errors in the BRD

1. **Splash vs performance conflict:** FR-SPL-04 (at least 2.5 s for new users) against NFR-P-02 (≤ 2.5 s to an interactive Home).
2. **The guest wipe collides with other rules:** the day-7 wipe coincides with the 7-day streak milestone (§8.3 vs §11), and the Q-13 "kids-safe guest mode" implies children are wiped weekly.
3. **Tracking before the age gate:** NFR-PR-03 gates age at sign-in, but §11 and §15 track guests by device ID before any age is known.
4. **Audio is inconsistent:** Phase 2 in §5.3, yet M-priority audio buttons appear in FR-LES-02, FR-BOOK-06 and FR-HOME-05, plus NFR-A-05 and Q-17. The MVP audio scope is undefined.
5. **No Tribe reward in the MVP:** the §6 Tribe row depends entirely on 1.1 or Phase 2 items.
6. **Content runway arithmetic is missing:** Levels 1–6 is about 280 shlokas, or roughly 75 lessons. A "Serious" user (3 lessons a day) runs out in about 25 days. Adding one level a week needs about 12–20 lessons a week (Chapter 2 alone is about 20), but the Phase 0 exit bar is 10 a week (§20, R-11).
7. **Launch date can't be met:** "Launch around Gita Jayanti" (§20) does not fit the BRD's own timeline.
8. **KPI definitions overlap:** guest conversion ≥ 40% and expiry loss ≤ 50% (§3.2) overlap and do not say how uninstalls are counted. They need definitions that exclude each other.
9. **Notification copy breaks A-09:** "Krishna's message for today is waiting" (FR-NOT-07) puts words in Krishna's mouth.
10. **Things that are missing altogether:**
    - budget, team size and cost per module
    - CMS requirements (roles, editorial and scholar-review workflow, versioning, provenance fields)
    - a panchang or festival data source (§5.2, FR-NOT-06)
    - an acquisition/ASO plan
    - a trademark search for the app name (Q-16)
    - device clock-tampering rules for the streak and guest timers
11. **Valmiki source text may not be free to use:** the "critical edition" source (§12) may carry editorial rights. The BRD treats it as public domain.

---

## 5. Founder questions (only you can answer these)

1. **Guest policy intent:** is the real goal sign-in conversion (then use a 7-day *lock*, #1) or do you specifically want data deleted? Should under-18 guests be exempt from expiry?
2. **Budget and timeline:** what can you spend in Phase 0 on commissioned translations, a reciter, a content advisor and privacy counsel? What is your hard launch date and team size? This decides #2, #3, #5 and #15.
3. **The game:** will you accept moving it to 1.1 (#2)? Is its purpose acquisition of young users (P4), or devotion? The answer changes its DPDP and design scope.
4. **Garuda Purana:** are you comfortable with Reader-only mourning-companion framing and no gamification (#4)? If not, what role do you see it playing for a beginner?
5. **Priority persona:** whose app is this at launch, Ramesh ji (Hindi-first, jap, Ramcharitmanas) or Ananya/Priya (English-first, Gita, diaspora)? This sets the default meaning language, design direction and 1.1 order.
6. **Lineage and advisor:** who is the content advisor? Should the app be strictly non-sectarian, or follow and credit one tradition's commentary (Q-10)?
7. **Under-18 accounts:** 18+ accounts with a device-only kids mode for MVP, or fund a parental-consent flow now (Q-13)?

*I recommend closing the remaining BRD questions as the APM proposed: Q-01 (Home only), Q-02, Q-03, Q-06, Q-07, Q-12, Q-14. Q-11 is closed by #13. Q-15 is answered by the runway fix in Gap 6.*

---

## 6. Next steps

**APM:** produce BRD v0.2 within a week of the founder's answers. It should apply the accepted decisions, fix the Section 4 gaps and add a runway/cost table.

**Senior Developer should review (once v0.2 exists):**
- Stack choice (Flutter vs React Native) with a view on the 1.1 game engine (for example Flame vs Unity) and the 40 MB install budget.
- Guest-to-account data model: local DB, merge (FR-AUTH-04), lock and expiry, and how reliable background jobs are on iOS. Also make the model household-ready (#16).
- Offline sync and conflict rules (NFR-O-02) for one combined devotion streak; streak and timer logic that resists device clock changes.
- Build vs buy for the CMS (content workflow, scholar sign-off, provenance per verse, playlist management).
- Audio delivery: verse-level streaming and caching, background playback, size per level.
- YouTube IFrame in an Android WebView, availability checks, API quota and audit.
- Push scheduling at local and sunrise times with the 2-a-day cap and quiet hours. Deferred deep links for WhatsApp shares.
- Devanagari font bundling and shaping; analytics initialised only after the age and consent gate.
- Per-module estimates against the 10–12 week build.

**Senior QA should review:**
- The Devanagari test matrix (NFR-L-01/02): 50 "torture" shlokas across the OEM list, dynamic type at 200%, dark mode.
- Guest lifecycle edge cases: lock and expiry timing, time zone changes, clock tampering, reinstall, merge on sign-in with conflicting data.
- Streak correctness at midnight, during travel, offline, and with lesson, mala and Chalisa all counting.
- Jap accuracy: 120 ms debounce, ≤ 50 ms latency, persistence after the app is killed, the 108 rollover, undo.
- Push rules: cap, quiet hours, deep links, permission denied.
- DPDP and store compliance flows: age gate before analytics, consent notice, deletion within 2 taps and purge within 30 days, data-safety labels.
- Performance on a reference low-end Android over 2G/3G, and offline behaviour per NFR-O-01.
- Accessibility (TalkBack/VoiceOver, reduce motion).
- Content QA checklist with the advisor: translation provenance, quiz answer accuracy, Garuda Purana framing.
