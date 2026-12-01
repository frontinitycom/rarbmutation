import { describe, expect, it } from "vitest";
import { languagePath } from "@/lib/language";
import { donationGoal } from "@/content/site";

describe("language switching", () => {
  it("keeps the current page when changing to German", () => {
    expect(languagePath("/simons-aso-therapy", "de")).toBe("/de/simons-aso-therapy");
  });
  it("returns the same page in English", () => {
    expect(languagePath("/de/join-natural-history-study/", "en")).toBe("/join-natural-history-study");
  });
  it("uses /de for the German homepage", () => {
    expect(languagePath("/", "de")).toBe("/de");
  });
});
describe("approved fundraising amounts", () => {
  it("retains 355000 euros raised", () => expect(donationGoal.raised).toBe(355000));
  it("retains the 800000 euro target", () => expect(donationGoal.goal).toBe(800000));
});
