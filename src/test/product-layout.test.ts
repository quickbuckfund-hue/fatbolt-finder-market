import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

const script = readFileSync("src/fatbolts/features/store/store-script.txt", "utf8");
const layoutFunction = script.match(/function lay\(\)\{[^\n]+?\}(?=mqp)/)?.[0];

function layoutClasses(layout: string, phone: boolean) {
  if (!layoutFunction) throw new Error("Store layout function was not found");
  const classes = new Set<string>();
  runInNewContext(`${layoutFunction};lay()`, {
    S: { pl: layout },
    mqp: { matches: phone },
    R: { classList: { toggle(name: string, on: boolean) {
      if (on) classes.add(name);
      else classes.delete(name);
    } } },
  });
  return classes;
}

describe("Product layout preferences", () => {
  it("automatically uses vertical cards on phones", () => {
    expect(layoutClasses("auto", true)).toEqual(new Set(["pl-v"]));
  });
  it("keeps the normal joined product grid on desktop", () => {
    expect(layoutClasses("auto", false)).toEqual(new Set());
  });
  it("respects an explicitly selected horizontal layout", () => {
    expect(layoutClasses("h", true)).toEqual(new Set(["pl-h"]));
  });
  it("respects an explicitly selected vertical layout on desktop", () => {
    expect(layoutClasses("v", false)).toEqual(new Set(["pl-v"]));
  });
});