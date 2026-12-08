import test from "node:test";
import assert from "node:assert/strict";
import { calculateTieredTotal as exercise } from "../exercices/ex09.js";

test("calculateTieredTotal", () => {
  assert.equal(exercise([2, 5, 6]), 108);
  assert.equal(exercise([0, 4, 5]), 80);
  assert.equal(exercise([]), 0);
});
