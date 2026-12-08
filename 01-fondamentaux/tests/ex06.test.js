import test from "node:test";
import assert from "node:assert/strict";
import { sumPrices } from "../exercices/ex06.js";

test("sumPrices([12, 5, 8]) doit renvoyer 25", () => {
  assert.deepEqual(sumPrices([12, 5, 8]), 25);
});

test("sumPrices([]) doit renvoyer 0", () => {
  assert.deepEqual(sumPrices([]), 0);
});

test("sumPrices([3, 3]) doit renvoyer 6", () => {
  assert.deepEqual(sumPrices([3, 3]), 6);
});
