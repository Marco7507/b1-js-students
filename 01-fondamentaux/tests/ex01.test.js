import test from "node:test";
import assert from "node:assert/strict";
import { calculateTotal } from "../exercices/ex01.js";

test("calculateTotal(12, 3) doit renvoyer 36", () => {
  assert.deepEqual(calculateTotal(12, 3), 36);
});

test("calculateTotal(7, 0) doit renvoyer 0", () => {
  assert.deepEqual(calculateTotal(7, 0), 0);
});

test("calculateTotal(4, 5) doit renvoyer 20", () => {
  assert.deepEqual(calculateTotal(4, 5), 20);
});
