import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { middleware } from "@/middleware";
import {
  format,
  formatPrice,
  getDictionary,
  isLocale,
  isMarketingPath,
  locales,
  plural,
  switchLocalePath,
} from "@/lib/i18n";

/** Every leaf path of a nested object, with array indexes, e.g. "home.features.0.title". */
function leafPaths(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") return [prefix];
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => leafPaths(v, prefix ? `${prefix}.${k}` : k));
  }
  return [prefix];
}

describe("dictionaries", () => {
  it.each(locales)("%s has no empty strings", (locale) => {
    const dict = getDictionary(locale) as unknown as Record<string, unknown>;
    const empty = leafPaths(dict).filter((path) => {
      const v = path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], dict);
      return typeof v !== "string" || v.trim() === "";
    });
    expect(empty).toEqual([]);
  });

  it.each(locales.filter((l) => l !== "en"))("%s covers the same keys as English", (locale) => {
    const en = leafPaths(getDictionary("en")).sort();
    const other = leafPaths(getDictionary(locale)).sort();
    // Plural forms legitimately differ per language, so compare everything else.
    const strip = (paths: string[]) => paths.filter((p) => !/(trustedBy|teamsCount)\./.test(p));
    expect(strip(other)).toEqual(strip(en));
  });
});

describe("format helpers", () => {
  it("fills placeholders and leaves unknown ones untouched", () => {
    expect(format("Hi {name}, {other}", { name: "Ada" })).toBe("Hi Ada, {other}");
  });

  it("uses CLDR plural rules, including Polish few/many", () => {
    const forms = { one: "{count} a", few: "{count} b", many: "{count} c", other: "{count} d" };
    expect(plural("pl", 1, forms)).toBe("1 a");
    expect(plural("pl", 3, forms)).toBe("3 b");
    expect(plural("pl", 5, forms)).toBe("5 c");
    expect(plural("pl", 22, forms)).toBe("22 b");
    expect(plural("en", 2, { one: "{count} x", other: "{count} y" })).toBe("2 y");
  });

  it("formats prices in the locale's currency", () => {
    expect(formatPrice("en", 12)).toBe("$12");
    expect(formatPrice("sv", 129)).toMatch(/129\s?kr/);
    expect(formatPrice("pl", 49)).toMatch(/49\s?zł/);
  });
});

describe("locale routing", () => {
  it("recognizes locales and marketing paths", () => {
    expect(isLocale("sv")).toBe(true);
    expect(isLocale("de")).toBe(false);
    expect(isMarketingPath("/public/pl/pricing")).toBe(true);
    expect(isMarketingPath("/public")).toBe(true);
    expect(isMarketingPath("/pl/pricing")).toBe(false);
    expect(isMarketingPath("/public/de")).toBe(false);
    expect(isMarketingPath("/people")).toBe(false);
    expect(isMarketingPath("/")).toBe(false);
  });

  it("switches locale while keeping the page", () => {
    expect(switchLocalePath("/public/en/pricing", "sv")).toBe("/public/sv/pricing");
    expect(switchLocalePath("/public/pl", "en")).toBe("/public/en");
  });

  it.each(["/public", "/public/en", "/public/sv", "/public/pl", "/public/en/pricing", "/public/sv/security", "/public/pl/contact"])(
    "serves %s to anonymous visitors without a login redirect",
    (path) => {
      const response = middleware(new NextRequest(`http://localhost:3100${path}`));
      expect(response.headers.get("location")).toBeNull();
      expect(response.headers.get("x-middleware-next")).toBe("1");
    },
  );
});
