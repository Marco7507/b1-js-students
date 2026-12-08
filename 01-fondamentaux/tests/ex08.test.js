import test from "node:test";
import assert from "node:assert/strict";
import { sumPricesBelow } from "../exercices/ex08.js";

test("sumPricesBelow([2, 5, 3], 5) doit renvoyer 5", () => {
  assert.deepEqual(sumPricesBelow([2, 5, 3], 5), 5);
});

test("sumPricesBelow([], 9) doit renvoyer 0", () => {
  assert.deepEqual(sumPricesBelow([], 9), 0);
});

test("sumPricesBelow([5], 5) doit renvoyer 0", () => {
  assert.deepEqual(sumPricesBelow([5], 5), 0);
});
