# Roadmap

## Traceability to mandatory review
| Review condition | Resolution |
|---|---|
| B1 photos exceed localStorage / GPS EXIF | IndexedDB; 1024/256 re-encode; pixel/byte caps; quota recovery; EXIF tests — Architecture, Test plan |
| B2 “shared” false / Safari deletion | device-only disclosure; Safari warning; persist status; export/import/reset; shared moved post-MVP — Product, Architecture |
| B3 misleading fake AI | scripted licensed samples; note/filename heuristic; Simulated label; bands; Unidentified — Product |
| B4 client hydration and future adapters | skeleton; async shop-scoped contracts; schema/Zod; adapter tests; missing-link state — Architecture |
| B5 speech/CSP claims | exact browser-speech disclosure; production CSP ADR/directives — Product, Architecture |
| Review data model/search/capture/queue/uploads/PWA/seed requirements | explicit models, query contract, ergonomics, transitions, signature checks, install metadata, marked seeds — Product/Test |
| Follow-up: import privacy, multi-tab, consumption, measurement | re-encode atomic import; Dexie upgrade events; Use 1; exact CI budgets — Architecture/Test |

## Milestones
- **M0 — decisions and docs:** approved product spec, architecture, test plan, roadmap/traceability, ADRs and asset-license register.
- **M1 — walking skeleton:** design system, static landing/client skeleton, CI, production headers, axe, Vercel preview. Gate: all B1–B5 represented and Claude-approved.
- **M2 — inventory core:** schema, Dexie repository/contracts, seed records, dashboard, review queue, detail/use/archive.
- **M3 — capture:** validation, EXIF-safe resize, simulator, note/location/dictation, duplicate merge and batch capture.
- **M4 — retrieval and resilience:** tested search/facets, PWA metadata, export/import, reset, persistence/recovery and multi-tab upgrades.
- **M5 — hardening:** browser/device matrix, accessibility, performance, privacy and security fixes.
- **M6 — production:** reconfirm cleared ShelfSignal name and Vercel subdomain; deploy; check headers and exact disclosures on production; rerun smoke, axe and Lighthouse; record Claude final approval.

Every milestone requires green CI and Claude review before merge.

## Later
Supabase authentication and true shared inventory; production-grade sync/offline; real multimodal identification; barcode/label printing; vendor compatibility/pricing; billing; analytics only with explicit consent; adjacent repair niches.


## Review-round-two mapping
Backup cap and maximum round-trip → M4. Complete review table and suggestion thresholds → M2/M3. Separate camera/gallery/sample controls → M3. Exact Safari/Home Screen migration advice → M1/M4. Rename decision and clearance, including repository rename from parthound → M0/M1. Duplicate/Use-1 edge cases → M2/M3. Permissions Policy/header delivery → M1. Image numerical limits → M3. Quantified performance → M5. Seed/liveQuery behavior → M2/M4. Credits/notices → M0/M1.

M0 creates an asset register and open-source notices (Dexie Apache-2.0, MiniSearch license). CC-BY credits, if any, appear at /credits. M6 real-device tests use production, Web Analytics/Speed Insights remain off, Deployment Protection is recorded, and rollback promotes the prior known-good deployment.
