# ShelfSignal

A mobile-first, photo-and-note spare-parts inventory demo for appliance-repair shops. Capture a salvaged part, confirm where it lives, and find or consume it before ordering another.

> **Demo limitation:** data stays in this browser on this device and is not shared. Browsers may clear it; Safari may remove inactive site data after seven days of Safari use without visiting the site. Install before entering data, or export from Safari and import into the installed app; their storage is separate. Export backups regularly.

ShelfSignal uses a transparent **Simulated** identifier; it does not claim real image recognition. ShelfSignal never saves audio recordings and keeps only the transcript. Your browser may send audio to its own speech service (for example Google, Apple or Microsoft) to create that transcript. No product analytics or telemetry are enabled; normal hosting access logs may exist.

## Stack
Next.js App Router, TypeScript, Tailwind, Dexie/IndexedDB, Zod, Vitest, Playwright and Vercel. Photos are validated, resized and re-encoded locally to remove EXIF/GPS.

## Planned development
```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm build
```

## Documentation
- [Product specification](docs/PRODUCT_SPEC.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Test plan](docs/TEST_PLAN.md)
- [Roadmap](docs/ROADMAP.md)

Private/proprietary project. No license is granted.
