# Test contract

Merge the app branch before this branch. CI deliberately fails when no app source
or lockfile exists; a green workflow must never mean that zero files were tested.

## Package contract

Required scripts: `lint` (`eslint .`), `typecheck` (`tsc --noEmit`),
`test`, `test:coverage`, `build`, `start` (`next start -p 3000`), and
`test:e2e`. Commit `package-lock.json`. Pin `vitest` and
`@vitest/coverage-v8` identically. Dev dependencies include Playwright, axe,
jsdom, fake-indexeddb, jest-dom and vite-tsconfig-paths.

Prefer roles; stable IDs are: `device-only-disclosure`, `capture-input`,
`simulated-suggestion`, `confidence-band`, `save-part`, and
`review-queue-indicator`. The `?testScenario=low-confidence` hook is enabled
only outside production.

## App-owned contract suites

- Run one async, shop-scoped contract suite against each InventoryRepository.
- Enforce all 15 queries in `fixtures/search-queries.json`, including normalized
  part numbers.
- Validate actual signature bytes: reject SVG, renamed SVG and scripted SVG.
- Inject `DOMException("...", "QuotaExceededError")` and verify recovery UI.
- Exercise resize, EXIF orientation/GPS removal in a real browser or pure
  byte-level environment, not jsdom. Stored longest edge is <=1024 px; 50 photos
  stay below 15 MB.
- Cover corrupted schema versions and missing-device deep links.

Target current desktop Chrome, iPhone WebKit and Pixel Chrome. Keyboard checks run
on desktop only. Service workers are blocked in CI. Axe exclusions require an
inline written reason.
