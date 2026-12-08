import test from "node:test";
import assert from "node:assert/strict";
import { countPricesAtLeast } from "../exercices/ex07.js";

test("countPricesAtLeast([9, 12, 20], 12) doit renvoyer 2", () => {
  assert.deepEqual(countPricesAtLeast([9, 12, 20], 12), 2);
});

test("countPricesAtLeast([], 12) doit renvoyer 0", () => {
  assert.deepEqual(countPricesAtLeast([], 12), 0);
});

test("countPricesAtLeast([1, 2], 3) doit renvoyer 0", () => {
  assert.deepEqual(countPricesAtLeast([1, 2], 3), 0);
});
