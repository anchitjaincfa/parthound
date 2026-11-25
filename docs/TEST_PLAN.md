# Test plan

## Continuous gates
From M1, GitHub Actions runs install, lint, typecheck, unit, production build and Playwright against `next build && next start`. Axe and security-header checks run every milestone. Vercel preview deploys start in M1. Each milestone receives Claude review before merge.

Playwright projects: Desktop Chrome, Desktop Firefox, Desktop WebKit, Mobile WebKit (iPhone) and Pixel/Chromium. Manual real-device coverage includes camera capture, dictation, persistence, image orientation and installability on iOS Safari 17+ and Android Chrome.

## Unit and contract tests
- Zod schema, migrations, corrupt/unknown reads and recovery.
- One async repository contract suite per adapter, all calls shop-scoped; two-tab versionchange/blocked migration behavior.
- Identifier samples, changing-note recalculation, bands, Unidentified, filename/note basis and spoken-location suggestion.
- JPEG/PNG/WebP signatures, SVG/HEIC rejection, 15 MB and pixel caps, orientation, tiled downscale/fallback decode, EXIF/GPS absence and quota recovery.
- Review transition table: low/unidentified/missing required => needs_review; capture correction remains needs_review; explicit valid review => reviewed; invalid later edit reopens.
- Duplicate normalization; same condition merges, different condition remains separate; Use 1 and zero/archive behavior.
- Search has 15 named fixtures with expected top-three result, normalization/synonyms/facets, archived default/toggle and unarchive; benchmark at 1,000 records.
- Import/export: 75 MB import / 70 MB export caps, schema/shop validation, merge/replace, collision, atomic rollback and a GPS-EXIF image that is re-encoded.
- Seed/reset choices and seed markers.

## End to end
Assert the exact device/Safari and speech disclosures on landing/capture/settings. Exercise `setInputFiles` with normal, large, rotated-EXIF, GPS-EXIF, SVG and HEIC fixtures. Mock SpeechRecognition. Cover capture, Save & capture next, duplicate merge, review queue, explicit review, search, detail, Use 1, archive/unarchive, absent deep link, export/import, reset and storage-persistence states. Assert no severe console errors.

## Quality thresholds
- Accessibility: zero critical/serious axe findings; keyboard-only capture; announced validation; >=48 px interactive targets.
- Performance: Lighthouse CI simulated mobile (4x CPU slowdown, 1.6 Mbps/150 ms) measures `/` and `/inventory`; LCP <2.5 s. First-party route JS budgets: landing <=110 KB gzip, inventory/dashboard <=180 KB, capture <=200 KB. Search/dashboard test uses 1,000 records.
- Storage: 50 compressed photo records total <15 MB; quota failure simulated.
- Privacy/security: no dangerous HTML; production headers; no GPS EXIF after capture or import; no analytics requests.
- Production: rerun Playwright smoke, disclosures, axe, headers and Lighthouse on the production domain.


Additional gates: test separate camera/gallery/sample controls; sample recognition by asset ID; every review-state row; confirmed spoken location; one-photo/60MP/white transparency limits; archived/different-bin/no-number/keep-separate duplicates; atomic decrement, undo, zero-stock and unarchive quantity; canonical import collisions/fixed seeds/migrations/pre-replace export/200-record round trip; IndexedDB seed flags, fixed IDs, liveQuery and replace reload. Firefox must hide unsupported dictation gracefully.

Performance uses median of 3 Lighthouse runs. Bundle budgets count browser-delivered application/framework JS gzip from build output, excluding browser extensions and Vercel toolbar. At 4x CPU slowdown, 1,000-record search p95 <100 ms, index build <500 ms, all 15 fixture queries run within that corpus. Mark `inventory-ready`; seed work is outside the loading critical path.

The exact shared disclosure constant appears in landing, capture and Settings. Production tests confirm Web Analytics and Speed Insights disabled, real-device install/persistence/camera checks, Deployment Protection decision, and rollback by promoting the prior known-good Vercel deployment.
