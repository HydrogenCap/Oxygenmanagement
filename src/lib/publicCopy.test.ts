import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

const banned: readonly { label: string; pattern: RegExp }[] = [
  { label: "[to confirm", pattern: /\[to confirm/i },
  { label: "Ivy House", pattern: /Ivy House/ },
  { label: "Knowl", pattern: /Knowl/ },
  { label: "Aldrich", pattern: /Aldrich/ },
  { label: "since 2020", pattern: /since 2020/i },
  { label: "national", pattern: /\bnational\b/i },
  { label: "across the UK", pattern: /across the UK/i },
];

function filesIn(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return filesIn(path);
    return [path];
  });
}

function publishedText() {
  const paths = [
    join(root, "index.html"),
    ...filesIn(join(root, "src")).filter((path) => !path.endsWith(".test.ts")),
    ...filesIn(join(root, "public")).filter((path) => /\.(html|txt|md|svg|json)$/.test(path)),
  ];
  return paths.map((path) => ({ path: relative(root, path), text: readFileSync(path, "utf8") }));
}

describe("published copy", () => {
  it("does not include open gaps, dropped project names, or excluded claims", () => {
    const hits = publishedText().flatMap(({ path, text }) =>
      banned
        .filter(({ pattern }) => pattern.test(text))
        .map(({ label }) => `${path}: ${label}`),
    );
    expect(hits).toEqual([]);
  });
});
