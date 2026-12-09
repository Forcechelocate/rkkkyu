// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { describe, expect, it } from "vitest";
import pkg from "../../package.json";
import { APP_VERSION } from "./version";

describe("version", () => {
  it("reads the real package version, never a hardcoded one", () => {
    expect(APP_VERSION).toBe(pkg.version);
    expect(APP_VERSION).toMatch(/^\d+\.\d+\.\d+$/);
  });
});
