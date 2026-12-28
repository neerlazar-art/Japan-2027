Deploy the contents of this folder as a static Vercel project (no framework, build command or paid services required). Open the HTTPS deployment in Chrome and choose Install app or Add to Home screen. Load once online before testing airplane mode. Existing favorites can be imported using the guide export/import controls. External maps and reservation links need internet. Update the cache version in sw.js for future releases.

Version 2.1: Categories, Neighborhoods, Search, My Day and dark mode. Deploy to the existing Vercel project to update the installed app; close and reopen online after deployment. My Day and theme are stored on each device.

Version 2.2: hotel banner links directly to Google Maps directions in all three cities, Neighborhoods mode renamed Area, compact tool tabs, updated offline cache. Deploy to the same production project. Existing storage keys are unchanged.

Version 2.3: Maps and direct Directions buttons in Categories, Area, Search and My Day; grouped sites have individual pairs. Existing destinations and storage keys unchanged. Deploy to the same Vercel project.

Version 2.4: Area buttons, per-city Remaining/Visited/All/Shortlist views, restore individual/all visited entries, compact/detail display, remembered city/mode/area/query/scroll position, smaller theme button, Food Nearby menu (eight Google Maps near-me searches), and cache status. Existing destination JSON and storage keys are unchanged; the initial visibility setting becomes Remaining, keeping existing visited/favorites/My Day data. Food searches use Google Maps and require connectivity; no API keys or billing. Google Maps chooses results; no in-app walking-time verification, sponsored-result filtering, or result-count limit. GPS ordering of the guide and verified Japanese addresses are deferred. Deploy to the same production URL. Export selections first if desired. Full live service worker and Android tests still required.

Version 2.5: Sage/Dark, five primary tabs, six aligned actions per destination, collapsed individual Details, inline Food Nearby with eight categories, personal Phrases with Japanese speech at normal and slow speeds. No embedded audio: device Japanese voice needed; offline audio not guaranteed. Existing destination JSON and storage keys unchanged. New file phrases.js is required. See HANDOFF.txt for verification details and deployment.

Version 3.1: copy all package files to existing GitHub repo; Vercel now uses vercel.json and build.cjs to produce public/ (no dependencies). Confirm deployment settings honor the config. Do not upload public/ itself. iPhone: Safari → Share → Add to Home Screen → Open as Web App if shown. Export selections from Samsung and import on iPhone if desired. Receipts have a separate backup. Keep GitHub private if itinerary details should not be public; the app itself remains publicly reachable unless access protection is configured.

3.0: same deployment and storage keys. Export selections before updating if desired. Close/reopen app online and confirm v3.4 · Offline ready at bottom before testing airplane mode. Kyoko is preferred without a selector; device default Japanese voice is used if Kyoko not exposed.

3.1: larger type and relaxed mobile spacing; Food button and Burger search. Same production URL and storage.

3.2: consolidated type sizing across the app, larger metadata, logistics, buttons and labels. Deploy to same production URL; confirm v3.4 · Offline ready after reopening online.

3.3: five standardized font sizes (16, 18, 20, 22, 25px), serif headlines and sans-serif reading text. Same production URL and saved data. Confirm v3.3 · Offline ready after reopening online.

3.4: deploy all root package files including entry-qr.js. Use Logistics → Immigration & Customs QR Code → Import QR Code to select your saved screenshot from Photos. Image remains on that device in IndexedDB and is not included in guide or receipt exports; keep the original screenshot in Photos. Reopen and test in airplane mode after v3.4 · Offline ready. Two utility tabs above three city tabs; use a city's Areas → All for complete geographic listings. No destination IDs or saved-state keys changed.
