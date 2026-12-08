import test from "node:test";
import assert from "node:assert/strict";
import { getPriceChanges } from "../exercices/ex11.js";

test("conserve les écarts négatifs, positifs et nuls", () => {
  assert.deepEqual(getPriceChanges([10, 7, 9, 9]), [-3, 2, 0]);
});

test("renvoie un tableau vide sans comparaison possible", () => {
  assert.deepEqual(getPriceChanges([]), []);
  assert.deepEqual(getPriceChanges([10]), []);
});
