import { readFileSync, readdirSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { describe, expect, it } from "vitest";
const ROOTS = ["app", "src", "components", "lib"];
const EXTS = new Set([".js", ".jsx", ".mjs", ".ts", ".tsx"]);
const TEST_FILE = /\.(test|spec)\.[jt]sx?$/;
const RULES = [
  ["dangerouslySetInnerHTML", /\bdangerouslySetInnerHTML\b/],
  ["eval", /\beval\s*\(/],
  ["Function constructor", /\bnew\s+Function\s*\(/],
  ["document.write", /\bdocument\.write\s*\(/],
  ["innerHTML assignment", /\.innerHTML\s*=/],
  ["outerHTML assignment", /\.outerHTML\s*=/],
  ["insertAdjacentHTML", /\.insertAdjacentHTML\s*\(/],
  ["srcdoc", /\bsrcdoc\s*=/i],
  ["javascript URL", /["'`]\s*javascript\s*:/i],
  ["string timer", /\b(?:setTimeout|setInterval)\s*\(\s*["'`]/]
] as const;
export function findViolations(source: string): string[] {
  return RULES.filter(([, p]) => p.test(source)).map(([name]) => name);
}
function walk(dir: string): string[] {
  try {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (["node_modules", ".next", "tests"].includes(entry.name)) return [];
        return walk(path);
      }
      return EXTS.has(extname(entry.name)) && !TEST_FILE.test(entry.name) ? [path] : [];
    });
  } catch { return []; }
}
describe("source safety invariants", () => {
  it("detects the tripwire fixture", () => {
    const s = readFileSync("tests/fixtures/unsafe-source.fixture", "utf8");
    expect(findViolations(s)).toEqual(expect.arrayContaining(["dangerouslySetInnerHTML", "eval", "innerHTML assignment"]));
  });
  it("rejects executable HTML sinks in application source", () => {
    const files = [...new Set(ROOTS.flatMap(walk))];
    expect(files.length, "No application source files were scanned.").toBeGreaterThan(0);
    const findings = files.flatMap((f) => findViolations(readFileSync(f, "utf8")).map((r) => `${relative(".", f)}: ${r}`));
    expect(findings).toEqual([]);
  });
});
