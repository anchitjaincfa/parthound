# Product specification

## Product
ShelfSignal is a mobile-first inventory tool for small appliance-repair shops. A technician photographs a salvaged part, describes it, confirms condition and shelf/bin, then finds and consumes it later instead of buying a duplicate. Appliance repair is the launch niche; the model can later serve auto salvage, phone and bicycle repair.

> **Demo mode:** Inventory is stored only in this browser on this device and is not shared. Safari may delete website storage after seven days of Safari use without visiting this site. Install before entering real data, or export from Safari and import into the installed app; Home Screen storage is separate. Export backups regularly. 

## Users and outcome
The primary user is a shop-floor technician working one-handed, in poor light, sometimes with gloves. The core outcome is finding an existing usable part in seconds.

## MVP journeys
1. **Capture:** use separate Take photo (capture=environment), Choose photo (no capture), or Try a sample controls for JPEG, PNG or WebP (15 MB raw maximum); validate signature; reject SVG and unsupported HEIC with clear guidance; remove EXIF/GPS and compress; type a note or optionally dictate; receive a clearly **Simulated** suggestion; confirm fields and location; save or **Save & capture next**.
2. **Find:** fuzzy search active inventory, normalized part numbers, synonyms and parsed facets; filters include category, condition, brand and bin. Archived records are hidden by default with an Include archived toggle.
3. **Use:** **Use 1** performs one atomic decrement and shows Undo. At zero, declining archive leaves a visibly Out of stock active record; accepting records installed, sold or scrapped. Unarchiving a zero-stock record requires quantity >=1.
4. **Maintain:** edit, explicitly mark reviewed, archive/unarchive, export/import, reset and inspect persistence status.

## Honest simulation
Eight licensed or original illustrated sample photos are chosen from an in-app Try a sample tray and recognized by bundled asset ID; each has a scripted suggestion. Other images use the current note/transcript, filename, keyword/synonym matches and model/part-number patterns. Real camera names are usually uninformative, so the UI says “Suggested from your note” when that is the signal and recalculates when the note changes. No signal yields Unidentified / Low. Outputs show High, Medium or Low—not invented percentages—and always show **Simulated**. A spoken/typed phrase such as “shelf B4” may suggest zone/shelf/bin, labelled Simulated, but location always requires confirmation.

## Capture ergonomics and privacy
Use separate Take photo (`capture="environment"`) and Choose photo inputs (same JPEG/PNG/WebP accept list, no capture) plus a Try a sample tray; controls are at least 48 px; conditions are large segmented buttons; recent bins lead the location picker. Plain text is the default. Dictation is progressive enhancement.

> ShelfSignal never records or stores audio and keeps only the transcript. Your browser may send audio to its own speech service (for example Google or Apple) to create that transcript.

This exact disclosure appears on landing, capture and Settings and is imported from one constants module. No analytics or telemetry are enabled. Vercel/hosting access logs may record normal request metadata, but inventory and images never reach the application server in demo mode.

## Data model
Every Part has `schemaVersion`, `id`, `shopId: "demo"`, `seedRecord`, name, category, applianceType, brand, partNumber, compatibleModels[], condition (`new | used-tested | used-untested | for-parts`), location {zone,shelf,bin,displayCode}, quantity, photos[], notes, aiSuggestion {name,category,band,source:"demo",basis}, reviewStatus, status, archivedReason (`installed | sold | scrapped`), createdAt and updatedAt.

Review states are `needs_review | reviewed`. Required capture fields are name, category, condition, confirmed location displayCode and quantity >=1. An unchanged High/Medium suggestion with every required field saves as reviewed. Low, Unidentified, missing/unchecked location, or editing away from a suggestion saves as needs_review. Only explicit Mark reviewed from a valid detail record clears it; later invalid edits reopen it. Seed records deliberately include both statuses. suggestionBand is High | Medium | Low | Unidentified; suggestionBasis is sample_asset | part_number_and_keyword | keyword | none. Sample asset=High; part-number pattern plus keyword=Medium; part number alone=Low; keyword alone=Low; none=Unidentified. Spoken locations remain unconfirmed and disable Save until tapped; if bypassed by recovery they need review.

Duplicate detection strips all non-alphanumeric characters case-insensitively, as search does. No part number means no automatic duplicate. Matching active part number plus condition offers Merge quantity or Keep separate, shows the existing bin, and requires shelving the unit there; the new photo may replace the primary or be discarded. Different conditions remain separate. Archived matches offer Unarchive and merge or Keep separate.

## Search contract
MiniSearch indexes all textual fields. Part numbers ignore case, spaces and dashes. Synonyms include fridge/refrigerator and pump/drain pump. Facet parsing recognizes condition terms, known brands and bin patterns such as B3. Archived records are excluded by default. Fifteen version-controlled queries each define an expected record; pass means it appears in the top three. Search and dashboard are exercised with 1,000 records.

## Import, export and reset
Versioned JSON export includes records and compressed photos plus seed markers. The enforced supported maximum is 200 records with one photo <=205 KB per record; warn at 180 and block new capture at 200 until archive/export cleanup; import is limited to 75 MB and export refuses above 70 MB with cleanup guidance, validates schema/shop, rechecks signatures and sends every image through the same decode/re-encode/EXIF-removal pipeline. Import is an all-or-nothing IndexedDB transaction. The user chooses Merge or Replace; Merge runs schema migrations, skips fixed-ID seed records and collisions whose canonical validated fields and processed photo hash match, otherwise rejects the whole import and lists colliding IDs; non-demo shop IDs are rejected. Replace first offers an export backup. Replace preserves nothing after confirmation. First visit installs marked seed records. Reset offers Restore sample inventory or Start empty. Raw recovery export is available for corrupt/old databases.

## Scope
Included: public landing, no-signup demo, dashboard/stats/recent parts, review queue, capture, search/filter, detail/edit/archive/use, settings, export/import/reset, install metadata. Excluded: real vision AI, authentication or shared inventory, billing, server storage, offline sync/caching, barcode printing, vendor integrations and stored audio.

## Acceptance
Targets: iOS Safari 17+, Android Chrome, current desktop Chrome/Safari/Firefox. Add/search/edit/use/archive/export/import persist; 15 searches pass; 50 photographed records remain below 15 MB; 1,000-record search remains responsive; zero serious/critical axe findings; keyboard capture works; errors are announced; landing LCP and dashboard LCP are <2.5 s on Lighthouse CI mobile profile; disclosures remain visible; stored/imported images contain no GPS EXIF.
