# Architecture

## Shape
Next.js App Router, TypeScript and Tailwind produce a static/server-rendered landing page and shell. Inventory routes are client-owned and render a skeleton until hydrated to avoid mismatch and empty flashes. IndexedDB via Dexie stores records and image blobs; localStorage holds small preferences only.

`InventoryRepository` and `PartIdentifier` are Promise-based from day one. Every repository operation requires `shopId`. Contract tests run against each adapter. These seams permit later Supabase and multimodal-AI adapters without rewriting the domain.

## Storage and image pipeline
Before storage: check JPEG/PNG/WebP magic bytes; reject SVG/unsupported HEIC; cap raw bytes at 15 MB; decode with a pixel-count guard; use `createImageBitmap(file,{imageOrientation:"from-image"})` with an `<img>` fallback; downscale in bounded tiles for iOS canvas limits; canvas-encode a longest-edge 1024 px JPEG near quality .75 plus a 256 px thumbnail. Re-encoding occurs before persistence and strips GPS/EXIF. Plain `<img>` renders blob URLs and revokes each URL on cleanup. Quota failures show Storage full with archive/export actions.

Dexie handles `versionchange` and blocked upgrades: warn both tabs, close the old connection, permit retry, and never partially migrate. Zod parses every read; `schemaVersion` migrations are explicit. Corruption/unknown versions open recovery with raw export or reset. Missing deep links render “Not on this device.”

Call `navigator.storage.persist()`; show granted/denied/unavailable and Safari’s seven-day risk in Settings and on landing/capture. Device-only storage is an intentional demo boundary, never described as shared.

## Import boundary
Export is versioned JSON with compressed images. Import maximum is 75 MB and export refuses above 70 MB. Merge/Replace is explicit; shop must be demo; collisions use canonical validated fields plus the post-processed photo hash. All records validate and all imported images pass the same signature, decode, pixel cap, re-encode and EXIF-removal path before one atomic transaction. A failure writes nothing.

## Identifier
Bundled samples map to scripted results. Arbitrary photos use note/filename tokens, synonyms and number patterns. Location phrases produce only a Simulated suggestion. Confidence rules are fixed: sample asset=High; part number plus keyword=Medium; part number alone=Low; keyword alone=Low; no signal=Unidentified. The implementation never presents the simulator as AI vision.

## Security and privacy
React escaping is the renderer; ESLint bans `dangerouslySetInnerHTML`. Zod 4 is configured `jitless: true`. No application secrets, external AI, analytics or telemetry. The optional browser speech service is the disclosed exception: ShelfSignal stores no audio, but the browser may send audio to Google/Apple. Hosting access logs still exist.

Production-only CSP:
`default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`.
The static unsafe-inline tradeoff is accepted because there is no server/user HTML and nonce middleware would force dynamic rendering. Add HSTS, nosniff, Referrer-Policy and Permissions-Policy. Development CSP is relaxed because Next dev requires eval.

## PWA
Ship manifest, 192/512 and maskable icons, apple-touch-icon and theme color. Do not cache in the MVP. Add a minimal pass-through service worker only if current Chrome installability requires it. Seed image licenses live in `docs/ASSET_LICENSES.md`.

## Decisions
- ADR-001: device-only demo now; Supabase/shared later.
- ADR-002: IndexedDB plus client re-encoding for capacity and location privacy.
- ADR-003: transparent heuristic simulator, never fake precision.
- ADR-004: production static CSP with documented unsafe-inline tradeoff.
- ADR-005: browser speech is optional and externally processed by the browser vendor.


## Operational detail
Public product name changed from PartHound because of a same-category PartsHound collision. ShelfSignal remains a working name pending M0 trademark/domain/repository screening; branding assets wait for clearance. Routes are `/`, `/inventory`, `/capture`, `/parts/[id]`, `/review`, `/settings`, and `/credits`; the dynamic part route is a client shell and renders Not on this device when absent.

The image header parser permits up to 60 megapixels before decode, handles 24–48 MP phones, fills transparent pixels white, and limits MVP records to one stored photo: primary <=180 KB plus thumbnail <=25 KB. Take photo and Choose photo are separate inputs; samples use asset IDs.

Production headers are emitted by `next.config`, including `Permissions-Policy: microphone=(self), camera=(), geolocation=(), payment=(), usb=()`. Vercel preview toolbar is disabled. Disclosure strings live in one constants module imported by UI and tests. Dexie `liveQuery` keeps tabs current; seed flag/declined flag and fixed IDs are stored transactionally in IndexedDB, off the critical render path. Replace import broadcasts a reload request.

Use 1 is an atomic modify with undo. Import compares canonical validated fields plus the post-processed photo hash, skips identical/fixed seed collisions, lists conflicts, migrates schemas, offers pre-Replace backup, and supports the 200-photo maximum within a 75 MB import/70 MB export ceiling.
