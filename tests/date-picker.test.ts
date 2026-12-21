import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { formatPickerValue, parsePickerDate } from "@/lib/date-picker";

describe("date picker values", () => {
  it("preserves date-only values in local time without UTC conversion", () => {
    const date = parsePickerDate("2026-12-09");
    assert.ok(date);
    assert.equal(date.getFullYear(), 2026);
    assert.equal(date.getMonth(), 11);
    assert.equal(date.getDate(), 9);
    assert.equal(date.getHours(), 0);
    assert.equal(formatPickerValue(date, false), "2026-12-09");
  });

  it("keeps the selected meeting time when changing its date", () => {
    const date = parsePickerDate("2026-12-10");
    assert.ok(date);
    const value = formatPickerValue(date, true, "16:35");
    assert.equal(value, "2026-12-10T16:35");
    assert.equal(parsePickerDate(value)?.getHours(), 16);
    assert.equal(parsePickerDate(value)?.getMinutes(), 35);
  });

  it("rejects invalid dates and supports empty optional filters", () => {
    for (const value of [undefined, "", "not-a-date", "2026-02-30"]) assert.equal(parsePickerDate(value), undefined);
  });
});
