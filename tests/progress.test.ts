import { describe, expect, it } from "vitest";
import { isPassed, PASS_RATIO } from "@/lib/progress";

describe("quiz pass rule", () => {
  it("passes at 80 % and above", () => {
    // Given a pass ratio of 80 %
    expect(PASS_RATIO).toBe(0.8);
    // When / Then
    expect(isPassed({ score: 8, total: 10, date: "" })).toBe(true);
    expect(isPassed({ score: 7, total: 10, date: "" })).toBe(false);
    expect(isPassed(undefined)).toBe(false);
  });
});
