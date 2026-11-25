# Test contract

Merge the app branch before this branch. CI deliberately fails when no app source,
lockfile, measured source lines, or required contract suite exists. A green run
must never mean that zero application behavior was tested.

## Package contract

Required scripts: `lint` (`eslint .`), `typecheck` (`tsc --noEmit`),
`test`, `test:coverage`, `build`, `start` (`next start -p 3000`), and
`test:e2e`. Commit `package-lock.json`. Pin `vitest` and
`@vitest/coverage-v8` identically. Dev dependencies include
`@playwright/test`, `@axe-core/playwright`, `jsdom`, `fake-indexeddb`,
`@testing-library/jest-dom`, and `vite-tsconfig-paths`. TypeScript must include
`tests/**`, `vitest.config.ts`, and `playwright.config.ts`.

Prefer roles; stable IDs are: `device-only-disclosure`, `capture-input`,
`capture-error`, `simulated-suggestion`, `confidence-band`, `part-name`,
`location-input`, `save-part`, `saved-part-name`, and
`review-queue-indicator`.

The deterministic `?testScenario=low-confidence` hook works only when
`NEXT_PUBLIC_PARTHOUND_TEST_HOOKS=1` and `VERCEL_ENV !== "production"`. CI
sets both inputs before build. Production Vercel deployments must ignore the hook;
therefore a `BASE_URL` targeting production intentionally cannot run this case.
Unit-test the scenario parser with the flag both on and off.

## Required app-owned contract suites

Vitest discovers only these exact paths/names; the QA completeness test fails if
any are absent:

- `tests/contract/repository.contract.test.ts`
- `tests/contract/search.contract.test.ts`
- `tests/contract/image.contract.test.ts`

The repository suite runs against every async, shop-scoped adapter. The search
suite reads all 15 rows in `tests/fixtures/search-queries.json` and checks the
declared first ID, including normalized part numbers. The image suite validates
actual signature bytes, rejecting SVG, renamed SVG, and scripted SVG.

Inject `DOMException("...", "QuotaExceededError")` and verify recovery UI.
Exercise resize, EXIF orientation/GPS removal in a real browser or pure byte-level
environment, not jsdom. Stored longest edge is <=1024 px; 50 photos stay below
15 MB. Cover corrupted schema versions and missing-device deep links.

Target current desktop Chrome, iPhone WebKit and Pixel Chrome. Keyboard checks run
on desktop only. Service workers are blocked in CI. The accessibility policy fails
critical and serious axe findings; moderate/minor findings are attached for review.
Any route or rule exclusion requires an inline written reason.
