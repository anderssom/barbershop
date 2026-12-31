import assert from "node:assert/strict";
import { test } from "node:test";
import {
  formatTime,
  getAvailableTimes,
  getDayRange,
  isValidDay,
  TIME_LIST,
  toBookingDate,
} from "./schedule";

const DAY = "2026-06-10";
const dayBefore = new Date("2026-06-09T12:00:00Z");

test("a grade vai das 08:00 às 18:00", () => {
  assert.equal(TIME_LIST.length, 21);
  assert.equal(TIME_LIST[0], "08:00");
  assert.equal(TIME_LIST.at(-1), "18:00");
});

test("o horário é o do Brasil, qualquer que seja o fuso do servidor", () => {
  const date = toBookingDate(DAY, "09:30");
  assert.equal(date.toISOString(), "2026-06-10T12:30:00.000Z");
  assert.equal(formatTime(date), "09:30");
});

test("remove horários ocupados", () => {
  const times = getAvailableTimes(
    DAY,
    [toBookingDate(DAY, "10:00")],
    dayBefore,
  );
  assert.equal(times.length, 20);
  assert.ok(!times.includes("10:00"));
});

test("remove horários que já passaram", () => {
  const now = toBookingDate(DAY, "17:10");
  assert.deepEqual(getAvailableTimes(DAY, [], now), ["17:30", "18:00"]);
});

test("o intervalo do dia cobre a noite no Brasil", () => {
  const { start, end } = getDayRange(DAY);
  const night = toBookingDate(DAY, "23:59");
  assert.ok(night >= start && night < end);
});

test("recusa dias inválidos", () => {
  assert.ok(isValidDay(DAY));
  for (const day of ["2026-02-31", "2026-13-01", "10/06/2026", ""]) {
    assert.ok(!isValidDay(day), day);
  }
});
