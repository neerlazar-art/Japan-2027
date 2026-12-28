# Japan 2027 — Master project record
Updated December 28, 2026 | Latest delivered release: 3.4

## Start here
Continue the existing Japan travel plan and personal PWA; do not reconstruct it from scratch. Use `Japan2027_V2_6.zip` as the current delivered source, and `CHANGELOG.md` for release history. The ZIP contains the full destination database, logistics, phrases and application code. Traveler confirmed 2.5 works on Samsung, including Japanese voice; 2.6 is not yet deployed. No fresh travel research was performed for this record.

## Trip and bookings
Neer Lazar (N-E-E-R), age 62, solo traveler. January 21–February 10, 2027; 19 hotel nights. This account is shared with his wife; do not transfer her preferences to him. Costs are in JPY, with USD as needed. No overall budget or maximum walking distance established. Carry-on roller plus Startt backpack; winter layers for Hokkaido through Tokyo.

| Date | Route / overnight | Existing arrangements (local times) |
|---|---|---|
| Jan 21 | New York → aircraft | JAL JL3 JFK 00:40 → HND Jan 22 05:00; seat 55G. Leave for airport evening Jan 20. |
| Jan 22 | Haneda → Sapporo | JL505 HND T1 08:00 → CTS 09:35; seat 35G; JR Rapid Airport to Sapporo. Hotel from 14:00. |
| Jan 23–26 | Sapporo | Flexible city exploration; optional Otaru. |
| Jan 27 | Sapporo → Fukuoka | JL3510 CTS 11:15 → FUK 14:00; seat 29H; Kuko subway to Tenjin. Hotel from 15:00. |
| Jan 28–Feb 2 | Fukuoka | Flexible city days; full day in Nagasaki, other excursions selective. |
| Feb 3 | Hakata → Shinagawa → Ebisu | Proposed Nozomi Green Car ~10:00–15:15; not booked. Yamanote Line to Ebisu. |
| Feb 4–9 | Tokyo | Flexible Tokyo exploration; optional Yokohama. |
| Feb 10 | Tokyo → New York | Checkout 11:00; luggage storage in Ginza area; airport train provisionally ~17:00; JL4 HND 19:45 → JFK 18:35 same day; seat 54C. |

Hotels (recorded as arranged in itinerary; original confirmations not independently inspected):
- Jan 22–27: Richmond Hotel Sapporo Ekimae, 1-1-7 Kita 3 Nishi, Chuo-ku. Check-in 14:00, checkout 11:00.
- Jan 27–Feb 3: Quintessa Hotel Fukuoka Tenjin Comic & Books, 3-2-10 Tenjin, Chuo-ku. Standard Double, 15:00/11:00.
- Feb 3–10: Prince Smart Inn Ebisu, 3-11-25 Ebisuminami, Shibuya-ku. Standard Double, 15:00/11:00. Existing plan says no post-checkout luggage storage.

All four flights are marked ticketed in the source. Airline and Expedia records are authoritative; hotel prices, cancellation deadlines and original confirmations are not reproduced here. No private booking codes.

### Transport action items
- Digital Suica and point-to-point tickets; no nationwide JR Pass. Consider Northern Kyushu five-day pass only if enough additional excursions justify it (prior quoted ¥15,000; unverified).
- February 3: book Smart EX Nozomi Green Car, EX Hayatoku-3, preferred D seat in cars 8–10 for Fuji. Earlier quote ¥24,320 vs ¥31,070 regular. Earlier plan: Jan 2 at 8 PM EST / Jan 3 at 10 AM JST; verify booking window, fare and actual reminder before relying on them. No new verification performed.
- February 10: Bounce near Ebisu (not booked); retrieve luggage and travel from Ebisu to Haneda T3. Complete tax-free customs confirmation before baggage drop.

## Travel decisions and interests
Flexible exploration, not a rigid daily schedule. History, Meiji industrial architecture, modern architecture, museums, neighborhood life, Japanese menswear, regional food and genuine geothermal onsen. No generic motivational language. Sushi and fish are fine; loves dashi; dislikes eel, shrimp, lobster and crab. No repeated seafood warnings.

- Sapporo: focus on the city; no Asahikawa or Snow Festival. Akarenga, Clock Tower, Hokkaido University Museum/Botanic Garden, Beer Museum, JR Tower T38, Hokkaido Museum/Historical Village, Moerenuma Park, Hill of the Buddha, Hokkaido Shrine/Maruyama and Hoheikan/Nakajima. Central Yukakyo at Jasmac Plaza preferred for natural geothermal bathing; Koganeyu and Hoheikyo optional longer trips. Kura-no-Yu removed from intended list. Otaru optional.
- Fukuoka: Tenjin/Daimyo/Yakuin, ACROS, Fukuoka Bank, Art Museum, City Museum, Asian Art Museum, Hakata Machiya, Prefectural Museum, Kushida/Tocho-ji/Shofuku-ji, Ohori/Maizuru. Nagasaki is a firm full-day priority, early to late, date open; Dejima, Glover Garden, Oura Church and Atomic Bomb Museum. Other possible excursions: Kumamoto, Arita/Okawachiyama, Mojiko and Dazaifu/Kyushu National Museum.
- Tokyo: heading is simply Tokyo, not limited to hotel neighborhoods. Nezu Museum removed (already visited). Azabudai Hills & teamLab Borderless included; actual elevated-view access unverified. Hillside Terrace/T-Site, Kyu Asakura House, TOP Museum, Yamatane, Teien Art Museum. Optional Yokohama anchored by Denimio, plus Red Brick Warehouse, Minato Mirai and Yamate.
- Shopping: one Shopping category per city, not a denim/heritage identity. Keep substantive garment information: wide trousers, pleats, cotton-cupro/cotton-linen, twill, adjustable hems, black/charcoal/indigo. Tokyo shops include 1LDK, 1LDK apartments., coverchord, VISVIM GENERAL STORE, OKURA, Eliminator, Styles Daikanyama, style department (STILL BY HAND), Ground Y and KUON, plus earlier stores. Exact addresses and research remain in `destinations.json`. Tokyo dining remains flexible; don't expand the static restaurant database unnecessarily.

## Current application
Static installable PWA; no framework, paid APIs or backend required. A small Node build script copies only public app assets to Vercel output; project records stay in GitHub. HTML, CSS, JS and JSON, manifest, service worker, icons. GitHub → Vercel production is the preferred update workflow; Vercel over Netlify to avoid credit anxiety. Existing production URL: https://japan2027v2vercel-app.vercel.app (do not change it). Older HTML site: https://japan2027-sigma.vercel.app. Version 2.0 installed on Windows/Android; user confirmed production update to 2.1 and reviewed 2.4 on Samsung. 2.5 confirmed working on Samsung on December 2. New iPhone acquired; 2.6 is the first target for iOS testing.

### Approved design and functionality
- Five substantial tabs on ONE row: Logistics, Sapporo, Fukuoka, Tokyo, Phrases. Dates below city titles. Sage default and Dark only; no stark white or additional themes. Remember theme.
- Hotel banner links directly to Maps directions. Compact colored category jump buttons; no unnecessary empty categories. Museums/history/architecture consolidated; Shopping by neighborhood. Keep category jump behavior, not needless filtering.
- Categories / Area / Search / My Day. Area uses tappable buttons, not a dropdown. Search content and names. My Day reorder/remove. Each destination compact by default, Details expands research; no global compact/detail toggle. Five actions: Maps, Directions, My Day, Mark visited, Details (full-width last row). No Shortlist; the guide itself is curated, and My Day is the daily shortlist. Individual links for grouped places remain under Details.
- Per-city Remaining default, Visited and All. Mark visited hides the item, not deletes it. Restore individual/all for that city; All shows items without clearing history. Save selections locally; export/import and preserve IDs/storage keys on updates.
- Remember city/mode/area/query/scroll position. Floating Top button. Version and cache status. Avoid affirmations, “Follow your curiosity,” repeated guidance, generic check-hours reminders or irrelevant restrictions. Preserve useful historical, shopping and transit notes.
- Food Nearby: eight immediately accessible buttons (Ramen, Pizza, Izakaya, Coffee, Sushi, Soba/Udon, Yakitori, Bakery) launch Google Maps near-me searches. User accepts this simple approach. No in-app ranking, sponsored-result exclusion or guaranteed 3–5 restaurants/5–15 min walking yet. Do not introduce paid APIs or billing without approval.

### Personal Japanese phrases
The source `phrases.js` contains 29 expressions and detailed word explanations. Natural casual Japanese for conversation; retain polite conventional greetings and restaurant expressions. User supplies additional phrases as learned. Collapsed rows show English and romaji; tap one row to reveal Japanese script, word breakdown, usage and Normal/Slow (0.40 rate) playback. Only one expanded at a time. Device Japanese TTS, not recordings. Prefer local Japanese voice; text is offline, speech offline availability depends on device. No in-app Add Phrase editor yet.

| Phrase | Romaji | Meaning |
|---|---|---|
| おはようございます。 | Ohayou gozaimasu. | Good morning (roughly before 10:30, flexible). |
| こんにちは。 | Konnichiwa. | Daytime greeting. |
| こんばんは。 | Konbanwa. | Good evening. |
| お願いします。 | Onegaishimasu. | Please, requesting/ordering. |
| ありがとうございます。 | Arigatou gozaimasu. | Thank you. |
| いただきます。 | Itadakimasu. | Before eating. |
| ごちそうさまでした。 | Gochisousama deshita. | Thank you for the meal. |
| 札幌にいた。 | Sapporo ni ita. | I was in Sapporo. |
| 今は大好きな東京にいる。 | Ima wa daisuki na Tokyo ni iru. | Now I'm in Tokyo, my favorite city. |
| 東京が大好き。 | Tokyo ga daisuki. | I love Tokyo. |

Grammar reference: ima = now; wa = topic marker; daisuki = really like/love; na connects it to a noun; ni marks location with iru/ita; iru = be (animate), ita = past; ga marks the thing liked in Tokyo ga daisuki, not “I”. Subject often implicit. Hebrew comparisons may help when requested, not as a blanket equivalence.

### Receipt wallet (2.6)
Logistics contains a collapsible Receipts panel. Photograph or choose a receipt, automatic date, optional tax-free checkbox, view/delete, and separate export/import of photos in JSON. Original image blobs stored in IndexedDB on device; no OCR, upload or financial calculations. Keep paper receipts and official purchase records. Export before changing phones. Visit Japan Web link included. No physical phone tests yet. Revisit the provisional Feb 10 airport departure time for customs refund procedure; not changed in the itinerary.

## Resume here
1. Deploy 2.6 through GitHub → Vercel. Copy all ZIP contents including `build.cjs`, `vercel.json`, `receipts.js` and both project records. Confirm Vercel output is `public` and excludes docs. Export old selections first if transferring from Samsung.
2. Test on iPhone Safari: open existing Vercel URL, Share → Add to Home Screen, Open as Web App if offered. Check v2.6, one-row tabs, compact phrases and Japanese Normal/Slow, camera/Photos, receipt export/import, My Day, visited, directions and airplane mode. Actual Safari and iPhone tests remain open. Data is local, not automatically synced.
3. Collect feedback and additional phrases; batch revisions rather than making a ZIP for every comment. Fix defects before adding optional complexity.
4. Keep advanced restaurant ranking by actual pedestrian routes (3–5 within 5–15 min, no sponsored results), nearby itinerary GPS ranking, verified Japanese taxi addresses, and in-app phrase editor as optional future ideas, not shipped features.
5. Confirm Azabudai viewing access and time-sensitive logistics at the appropriate point. Do not redesign trip.

## Maintenance rules
Preserve source files and full destination research. The 62-entry database (19 Sapporo, 19 Fukuoka, 24 Tokyo) is identical in releases 2.1–2.6. Older labels remain in a few underlying data headings/descriptions; simplify displayed shopping taxonomy without removing historically meaningful heritage references. Do not change content merely to redesign the UI. Keep private booking codes and credentials out of public deployments. Bump service-worker cache version when releasing changes. Keep GitHub commits and append a concise changelog entry for each delivered version (added/changed/fixed/deferred/verified). Update this master only with current decisions; do not accumulate obsolete proposals here.

Source basis: conversation, available archived HTML files, and actual V2.0–V2.5 ZIPs including README/HANDOFF files and 2.5 HTML/JSON/phrases plus actual 2.6 source and recent conversation. No new external research or full live application testing for this consolidation. Earlier handoff has more detailed travel narrative; actual data files remain authoritative for app content.

Additional phrases (see phrases.js for full Japanese and breakdowns): casual good morning, this one please, check please, that was delicious, sparkling water, bottle of water, thanks after meal, no thank you, how much, restroom, this place please, to here please, getting off, formal and conversational right/left/straight. No duplicate Itadakimasu. Nasal G note added.



## Current release 2.7 — December 5
Overrides older UI descriptions: collapsed destination cards reveal compact colored actions on tap, one open at a time. Details also close when another card opens. Compact category headings, Area terminology, stronger primary tabs. Logistics starts with Jan 2/3 booking entry, no KPI cards; digital Suica, Relwen wool/acrylic. Otoya preferred if exposed, slow 0.40, experimental playback audio session. Tools Infinity added from user screenshot, not verified. Seven entries have added context. iPhone testing and deployment pending.

## Current release 2.8 — December 14
Compact schedule and status labels; date highlights; persistent packing checklist; Culture and Yokohama categories; seven new Tokyo entries; six approved stores removed (two from a combined entry); Bounce replaces locker plan; expandable tax-free reminder; explicit persistent Japanese voice selection without silent fallback. No transit scratchpad. Verify Bounce, AND PHEB, customs kiosk and physical iPhone playback.


## Version 2.9 — December 15, 2026
Restored readable typography with compact padding and stronger separators. Added 12 new museum options (Yamatane already present) and two new Spincoaster bars (original retained) in their respective areas. Sightseeing remains unscheduled; retain closed museums as reference options. Exhibition schedules and bar hours not independently reverified. Existing local storage keys retained.


## Version 3.0 — December 26, 2026
- Same logistics and independent destination-guide model: no fixed sightseeing schedule.
- Sage background #C5CFBF and card #D6DFCF, preserve 2.9 reading sizes and stronger dividers. English/Romaji 18 px; interlinear word meanings 16 px; explanations 17 px; Japanese script remains 19 px.
- Single Kyoko-first Japanese voice, no picker or success status. If Kyoko is not exposed, use the device's default Japanese voice; normal 1.0 and slow 0.4. Actual iOS and Silent Mode playback still require user testing.
- In Area view, select an area and choose Hide <area>. Remaining excludes all manually hidden destinations, without altering visited history. Completed areas disappear automatically. Hidden Areas allows restoring manually hidden areas, viewing completed areas with history intact, or explicitly resetting their visited entries. Hidden areas persist locally and are included in selection exports.
- Pre-trip Tasks separate from Master Schedule (Jan 21–Feb 10). Jan 2/3 Smart EX booking remains above the travel schedule. Visit Japan Web is directly accessible under pre-trip tasks. External HTTP(S) links open in a separate context; iOS may open Safari or Google Maps.
- 104 unique destinations: Sapporo 24, Fukuoka 24, Tokyo/Yokohama 56. Added approved B-SIDE LABEL shops (Harajuku, Shimokitazawa, Kichijoji, Ueno, Yokohama), Hands branches, Moyuk Sapporo Loft, Kappabashi shopping with vegetable peeler and lemon squeezer, Smart Clothing Store Harajuku and Daimyo, Kichijoji branch unverified, LOTUS, Hakata D-STOCK, BROOKLYN, UNIQUE & SONS and UNIQUE JEAN STORE. Tanukikoji retains its own arcades and Chikaho entry, with its original ID. Shimokitazawa also has an independent vintage shopping area entry. Hands Be Stellar Place is marked closed (company history confirms March 2019); nearby Hands Sapporo is current.
- Removed redundant transit-button instructions and duplicate descriptions; new museum reminder is simply “Check exhibition and opening hours.” Verified AND PHEB address and hours against its website. Store hours and stock can change, and some branch details remain unverified.
- Storage keys, original IDs, packing checklist, receipts, My Day and visit history retained. Service worker and version status updated.
- Node syntax/build/data checks, state persistence and phrase-generation tests using simulated browser APIs passed. Full browser rendering, live Vercel deployment and actual iPhone/offline/audio testing remain pending (local browser binary unavailable). 


## Version 3.1 — December 27, 2026
- Readability-first: larger heading typography, labels and body text throughout all five tabs; 25 px category headings, 22 px destination titles, 17 px metadata and body, 16 px action controls; more vertical spacing. On narrow phones, primary navigation and exploration tabs wrap to larger touch targets instead of shrinking.
- Keep original Sage/Dark palettes, collapsed cards, data, and layout functions. Adjust jump scroll offset to the actual taller header.
- Food Nearby button renamed Food and enlarged; Burger added to the nine-choice grid.
- Existing data, selections, receipts, packing and phrase behavior retained. Cache version 3.1. Syntax, static build and structural checks passed. Actual iPhone layout and audio remain to be tested.

## Version 3.2 — December 27, 2026
- Removed legacy conflicting typography rules; readable 19px destination metadata, 18px reading text, 17px buttons and minimum 16px secondary labels. Main headings and destination names unchanged.
- Same production origin, data and storage; cache v3.2. Actual iPhone and live deployment tests pending.

## Version 3.3 — December 27, 2026
- Standardized typography to exactly 16/18/20/22/25px, with 20px destination metadata and 18px controls. Two typeface roles, no legacy sizes or responsive heading variation.
- Same app data, behavior and production origin; updated cache v3.3. Physical iPhone testing and live deployment pending.

## Version 3.4 — December 28, 2026
- Two utility navigation tabs above three equal-width city tabs. Removed the duplicate Areas category while retaining geographic Areas view and all original destinations.
- Confirmed Bounce storage on Feb 10: Private Tanning Salon RBC (Riverstone Heim 2F, 1-8-3 Ebisu), two suitcases, 11:00 drop-off and ~17:00 pickup; 16:30 suggested if convenient. Open 11:00–23:00; booking QR in Bounce.
- Visit Japan Web immigration/customs screenshot: import once from iPhone Photos into the collapsible Logistics QR panel; local IndexedDB only, no screenshot bundled. Copy Link available for Safari. Keep original screenshot in Photos.
- Five font sizes retained; cache v3.4. Physical iPhone and live Vercel deployment tests pending.
