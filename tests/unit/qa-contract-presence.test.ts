import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const REQUIRED_CONTRACTS = [
  "tests/contract/repository.contract.test.ts",
  "tests/contract/search.contract.test.ts",
  "tests/contract/image.contract.test.ts"
];

describe("QA suite completeness", () => {
  it("requires every app-owned contract suite", () => {
    expect(
      REQUIRED_CONTRACTS.filter((path) => !existsSync(path)),
      "Required contract suites are missing"
    ).toEqual([]);
  });

  it("contains 15 unique, enforced search scenarios", () => {
    const rows = JSON.parse(
      readFileSync("tests/fixtures/search-queries.json", "utf8")
    ) as Array<{ query: string; expectedFirstId: string }>;
    expect(rows).toHaveLength(15);
    expect(new Set(rows.map(({ query }) => query.toLowerCase())).size).toBe(15);
    expect(rows.every(({ query, expectedFirstId }) =>
      query.trim().length > 0 && expectedFirstId.trim().length > 0
    )).toBe(true);
  });
});
