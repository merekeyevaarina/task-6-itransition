import { describe, expect, it } from "vitest";
import { getLocaleData } from "./localeData";
import { getLocales } from "./locales";

describe("getLocaleData", () => {
  it.each(getLocales().map((locale) => locale.code))(
    "loads valid data for %s",
    (code) => {
      expect(() => getLocaleData(code)).not.toThrow();
    },
  );
});
