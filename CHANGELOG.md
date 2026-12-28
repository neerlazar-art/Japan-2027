# Japan 2027 — Development changelog
Updated December 28, 2026

Chronological record of delivered changes and decisions. Latest delivered release: **3.4**. Keep this file beside the app code in GitHub; append each new release rather than rewriting history. A delivered ZIP is not proof that it has been deployed or that every feature works on a physical device.

## HTML era — editorial drafts (2026, before PWA)

| Draft | Added, changed or improved |
|---|---|
| Initial HTML guides | Interactive logistics and three-city planning, destination research, map links and flexible exploration. Several early iterations and Gemini revision retained as backups. |
| 1 | Editorial mobile field guide; organized city sections and category navigation. |
| 2 | Floating Top button; geothermal research shortlist and navigation adjustments. |
| 3 | Compact, practical category navigation replaced oversized controls; two-column category buttons became the preferred style. |
| 4 | Expanded Fukuoka museum research, including Asian Art Museum, Hakata Machiya Folk Museum, Kyushu National Museum and Prefectural Museum; reinforced Nagasaki full-day priority and Sapporo city focus; refined dining descriptions. |
| 5 | Added ten Tokyo menswear stores with neighborhood addresses, fabrics and cut preferences; expanded shopping research. |
| 6 | Refined category jumps and grouping, maps for related sites, import/export for shortlist and visited, Expedia hotel links without hotel booking numbers, expanded Sapporo and Yokohama choices. Attempted offline conversion removed Tailwind CDN but omitted complete replacement CSS. |
| Offline Fixed | Embedded missing styling directly in HTML after Android rendering failure. No phone restart required. |
| 7 | Removed “Follow your curiosity,” redundant Field Guide headings and other promotional phrasing; tightened spacing. |
| 8 | Made main navigation substantial, rounded and bold with date labels; introduced two-by-two mobile layout. |
| 9 | Corrected main navigation to one horizontal row, retaining the larger buttons. User approved this layout. Stable HTML backup. |

Early draft summaries reconstructed from actual archived HTML and accessible discussion; not a complete record of every minor edit. Preserve the historical files rather than reintroducing superseded designs.

## 2.0 — Installable PWA (November 24, 2026)
**Package:** `Japan_2027_V2_Vercel.zip`

- Converted ninth-draft design into separate HTML, CSS, JavaScript, JSON, manifest, service worker and application icons.
- Enabled installation through Chrome and offline app-shell/data caching; no build framework or external database.
- Tokyo heading simplified; replaced Nezu Museum with Azabudai Hills/teamLab Borderless; shopping taxonomy simplified in the app. Underlying older descriptions may retain original terminology.
- Preserved existing shortlist, visits and import/export.
- User deployed to Vercel and installed on Windows laptop and Samsung phone. The primary production URL became `https://japan2027v2vercel-app.vercel.app`.
- Lesson: the first release deliberately looked much like HTML because the architecture changed, not the visual experience. Live offline behavior not independently confirmed.

## 2.1 — Exploration and planning tools (November 24, 2026)
**Package:** `Japan_2027_V2_1_Vercel.zip`

- Added Neighborhoods, full-content Search, My Day (reorder/remove), and dark mode.
- Added `features.js`; retained Category mode and main navigation. Area metadata was added to the database.
- Saved day selections and theme locally on each device.
- User deployed to the same Vercel production project; screenshot confirmed new modes appeared without reinstalling.
- Feedback: “Neighborhoods” overflowed its button; hotel banner should link to directions.

### 2.1 Codex handoff (same functional version)
**Packages:** `Japan_2027_V2_1_Codex_Handoff.zip`, `Japan2027.zip`

- Recovered original 2.1; removed private flight booking codes and their copy buttons from HTML; added HANDOFF.txt. No destination or functional changes. The earlier archive is not the sanitized copy.
- Shorter ZIP filename supplied after download issue. User uploaded a copy and deployed successfully. This is not a new numbered release.

## 2.2 — Direct hotel directions and Area label
**Package:** `Japan2027_V2_2.zip`

- Made all three hotel banners clickable Google Maps directions links; no fixed origin so Maps can use the traveler's current location.
- Renamed Neighborhoods to Area to eliminate text overflow, keeping four exploration buttons in one row.
- Preserved 62 destinations and storage keys; bumped cache.
- Syntax and local asset checks reported; live mobile rendering/routing not verified at delivery.

## 2.3 — Maps and Directions throughout
**Package:** `Japan2027_V2_3.zip`

- Added both Maps (location) and Directions (navigation) for all primary entries in Categories, Area, Search and My Day.
- Added paired links for related attractions within grouped entries; shared renderer for consistency.
- Preserved data and saved-state keys; bumped cache.
- Simulated mobile checks reported across four modes; actual map locations/routing and live caching not independently verified.
- Feedback: Area's dropdown felt like a legacy form. Wanted modern tappable choices and less unnecessary UI text.

## 2.4 — Completion tracking, compact mode and nearby food (November 26, 2026)
**Package:** `Japan2027_V2_4.zip`

- Replaced Area dropdown with individual tappable area buttons.
- Per-city Remaining / Visited / All / Shortlist; mark visited hides completed destinations by default; individual and city-wide restoration; no deletion of research.
- Added compact/detailed display with expandable details, remembered city/mode/area/search/scroll, smaller theme button and version/cache status. Extended selection export to day and preferences.
- Added Food Nearby prototype: eight category links to Google Maps near-me searches; no API keys or billing. Google handles results, not verified walking-time ranking.
- Preserved 62 destinations and storage keys. Existing visited selections retained; default visibility switched to Remaining.
- Simulated tests reported, but user observed food categories were not apparent and compact/detailed looked similar. Screenshot showed uneven destination-action alignment. These observations prompted 2.5.
- Deferred GPS-based ordering and Japanese taxi addresses because verified location/address data was unavailable.

## 2.5 — Sage, aligned cards and Japanese phrases (December 1, 2026)
**Package:** `Japan2027_V2_5.zip` — latest delivered release

### Added
- Fifth primary tab, Phrases, at end of one-row navigation.
- Ten phrases in Daily Greetings, Dining & Ordering and Casual Conversation; script, romaji, English and expandable grammar/word-by-word explanations.
- Normal and Slow (1.0 and 0.65 rates) Japanese pronunciation through browser/device speech synthesis. Prefer local Japanese voice; no embedded sound recordings or paid TTS.
- New required file `phrases.js`, included in service-worker cache.

### Changed / fixed
- Only Sage (default, soft muted green) and Dark (charcoal); migrate old light preference, preserve old Dark choice.
- Removed global Compact/Detailed toggle. All destination cards compact by default, individually expandable Details.
- Six aligned equal-sized actions in two columns in all exploration modes; individual related maps/directions retained in Details.
- Food Nearby inline panel with eight clearly visible category links: Ramen, Pizza, Izakaya, Coffee, Sushi, Soba/Udon, Yakitori and Bakery.
- Preserved destination data, localStorage keys, visited, favorites, My Day and view preferences. Cache version now `japan-2027-v2-5`.

### Verification and open issues
- Release HANDOFF documents syntax, asset and simulated 390px mobile DOM checks, including six-button alignment, eight food links, ten phrases and mocked speech rates. Normal localhost navigation was blocked; these were not live Vercel or physical Android tests.
- During this changelog consolidation, all six original PWA ZIPs passed archive integrity checks; destination JSON compared byte-for-byte equal from 2.1 to 2.5. 2.5 package contains 12 files. Source confirms 19 Sapporo, 19 Fukuoka and 24 Tokyo entries. No new live testing performed.
- 2.5 deployment not yet confirmed. Test real Japanese voice, offline speech, cache updating, actual Maps and state persistence on Samsung. Phrase text is cached; speech may require connectivity/device downloads.
- In-app Add Phrase editor not included. Edit `phrases.js` for now. No API restaurant ranking, GPS sorting or verified Japanese taxi addresses implemented.
- No changes to travel dates or hotel arrangements in the 2.5 release.

## Version 2.6 — December 3, 2026
- Added 19 phrases (29 total), removed duplicate entries, added natural taxi alternative and nasal G note.
- Compact phrase rows; one expansion at a time with script, usage, breakdown and Normal/Slow playback. Slow rate reduced from 0.65 to 0.50. User confirmed Samsung speech worked in 2.5.
- Removed separate Shortlist UI/filter; preserved legacy favorites in stored backup data only. Existing shortlist view migrates to Remaining. My Day and visited storage unchanged; five aligned destination actions.
- Added local receipt photo wallet under Logistics, tax-free flag, date, view/delete and JSON photo export/import; no OCR/API/upload. Visit Japan Web link. No changes to trip timing.
- iOS safe-area CSS, Apple home-screen icon and web-app metadata; keep device voice selection with Japanese language fallback. Actual Safari speech, camera, downloads, storage and offline tests pending.
- Include master record and cumulative changelog in ZIP/GitHub; Vercel build copies allowlisted assets only. Cache bumped to v2-6. Destination JSON unchanged.
- Verification: JS syntax, file references, build output and ZIP integrity checked. Chromium navigation blocked by administrator; no full browser or live iPhone test. See HANDOFF.txt.

## Future releases — entry template

### [Version] — [date]
**Package / Git commit:**
**Added:**
**Changed:**
**Fixed:**
**Preserved / migrated:**
**Deferred / known issues:**
**Verified:** Distinguish source checks, simulated tests, live phone tests and user-confirmed deployment.
**User feedback:**

## Evidence and scope
Source: archived first through ninth HTML drafts, Offline Fixed HTML, six original PWA release ZIPs, their README/HANDOFF files, and accessible conversation. Dates only recorded where established. This is a feature-level release log, not an exhaustive code diff or independent audit of every claimed test. No private booking codes or external research included.


## December 4, 2026 — handoff for pending 2.7
- User reports iPhone home-screen installation succeeded and Japanese audio sounds great; other iPhone features not confirmed.
- User has transferred to digital Suica on iPhone. Remove every reference to physical Suica and cash reloading; do not add Apple Wallet instructions, reminders or benefits.
- Change slow Japanese TTS rate from 0.50 to 0.40; keep normal at 1.0 and the existing voice selection. Test actual iPhone behavior.
- These are pending changes, not a delivered 2.7 release. Use actual 2.6 ZIP as source; preserve existing app data and design.

## 2.7 — December 5, 2026
Delivered ZIP: Japan2027_V2_7.zip. Collapsed destination actions, single expanded card/details, compact controls and headings, stronger tabs, Area labels, chronological logistics, digital Suica, Relwen correction, Tools Infinity and seven context additions. Otoya preference, 0.40 slow, experimental silent-mode playback. Preserved IDs and storage keys. Syntax/build/archive checks only; physical iPhone testing and deployment pending.

## 2.8 — December 14, 2026
- Compact schedule and app spacing, current-date highlights, persistent packing checklist.
- Culture and Yokohama labels; independent Nakano, Koenji, Kichijoji and three Yoyogi walks plus AND PHEB.
- Removed KUON, VISVIM, Eliminator, Ground Y, Nigel Cabourn and Real McCoy’s from active recommendations.
- Bounce replaces locker plan; bold tax-free reminder with details. No scratchpad.
- Persistent explicit voice selection, no automatic fallback. Physical iPhone testing pending.


## Version 2.9 — December 15, 2026
Restored readable typography with compact padding and stronger separators. Added 12 new museum options (Yamatane already present) and two new Spincoaster bars (original retained) in their respective areas. Sightseeing remains unscheduled; retain closed museums as reference options. Exhibition schedules and bar hours not independently reverified. Existing local storage keys retained.


## 3.0 — December 26, 2026
- Darker Sage; larger English/Romaji phrase text, aligned interlinear meanings, single Kyoko-first voice and no selector.
- Persistent hide/restore of individual areas; auto-hide fully visited areas; explicit restoration of visited entries.
- Pre-trip tasks separated from Master Schedule; Visit Japan Web accessible directly; external links open separately.
- Concise destination details; 24 additional entries including B-SIDE LABEL shops, Hands, Loft, Kappabashi, Smart Clothing Store, Fukuoka UES stockists, distinct UNIQUE & SONS and UNIQUE JEAN STORE, and Shimokitazawa. Existing ID and storage keys unchanged. 104 unique destinations.
- Closed Hands Be Sapporo and unverified Smart Clothing Store Kichijoji marked accordingly. New data uses retailer/manufacturer sites where available.
- Syntax, static build, data validation and simulated state/phrase tests passed. Physical iPhone testing and Vercel deployment pending; local graphical browser unavailable.


## 3.1 — December 27, 2026
- Generous font sizes and touch areas across all tabs, including category headings, titles, area labels, logistics, phrases, receipts, packing and navigation; responsive wrapped navigation rather than tiny labels.
- Larger Food button, ninth food option (Burger), and a balanced 3×3 food grid. Updated scroll offset and offline cache. Same content and saved-data storage.
- Syntax/build/static structure checks pass; physical iPhone testing pending.

## 3.2 — December 27, 2026
**Package:** `Japan2027_V3_2.zip`

- Consolidated custom typography and removed older competing font-size declarations and shorthand resets. Destination area/category metadata is now explicitly 19px (previous 11px rule removed), with improved contrast.
- Main destination names remain 22px, category headings 25px. Reading text, logistics, packing and supplementary details 18px; secondary text at least 16px. Main buttons 17px, with wrapping and generous hit targets.
- Retained all destination data, food choices, existing local-storage keys, phrase behavior and receipts. Updated the offline cache and release status.
- Static CSS cascade and build checks performed; live iPhone testing and deployment remain pending.

## 3.3 — December 27, 2026
**Package:** `Japan2027_V3_3.zip`

- Replaced all ten fixed sizes and the responsive heading size with exactly five shared design tokens: 16, 18, 20, 22 and 25px.
- 16px secondary labels/dates; 18px ordinary text and controls; 20px neighborhood descriptions, English phrases and romaji; 22px entry names and secondary headings; 25px major headings. Japanese script 18px.
- Kept the serif and sans-serif visual hierarchy; aligned the formerly monospaced savings label using tabular sans-serif numerals.
- Same destination data, packing, receipts, preferences and food searches. Cache and status v3.3. Static validation/build passed; live iPhone/deployment tests pending.

## 3.4 — December 28, 2026
**Package:** `Japan2027_V3_4.zip`

- Navigation: Logistics and Phrases occupy two elongated utility tabs; Sapporo, Fukuoka and Tokyo form a second row of three equal-width tabs. City dates retained.
- Removed the redundant Areas activity category. Walk and street-exploration entries remain normal destinations, classified into existing Culture or Shopping categories and grouped by their neighborhoods; no destination records or IDs removed. Areas mode now has geographic headings and the All status preserves access to every area. Tokyo has 56 entries across 26 area labels; 104 entries across all three cities.
- February 10 Bounce reservation: Private Tanning Salon RBC, 1-8-3 Ebisu, Riverstone Heim 2F, two suitcases, 11:00 drop-off, approximately 17:00 pickup (suggested earlier pickup 16:30 if convenient), directions and booking QR reminder.
- Logistics includes a collapsible Immigration & Customs QR Code panel with local-only photo import, original image display, replace and remove. IndexedDB stores the original file on the device; no personal QR image bundled, uploaded or exported. Keep original in Photos. Site link retained with Copy Link for Safari.
- Five standardized font sizes, existing storage keys, nine food choices, receipt wallet, packing, speech and destination IDs preserved. Cache v3.4 includes entry-qr.js.
- Build, static data/UI/config checks and simulated QR storage/clipboard tests passed. Real iPhone scanning, offline storage persistence, Safari link handling and live deployment remain to be tested.
