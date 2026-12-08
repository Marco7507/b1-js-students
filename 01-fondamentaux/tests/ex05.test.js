import test from "node:test";
import assert from "node:assert/strict";
import { getTicketPrice } from "../exercices/ex05.js";

test("getTicketPrice(11) doit renvoyer 5", () => {
  assert.deepEqual(getTicketPrice(11), 5);
});

test("getTicketPrice(12) doit renvoyer 9", () => {
  assert.deepEqual(getTicketPrice(12), 9);
});

test("getTicketPrice(15) doit renvoyer 9", () => {
  assert.deepEqual(getTicketPrice(15), 9);
});
