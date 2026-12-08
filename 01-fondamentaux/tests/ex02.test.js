import test from "node:test";
import assert from "node:assert/strict";
import { applyFixedDiscount } from "../exercices/ex02.js";

test("applyFixedDiscount(40, 5) doit renvoyer 35", () => {
  assert.deepEqual(applyFixedDiscount(40, 5), 35);
});

test("applyFixedDiscount(20, 0) doit renvoyer 20", () => {
  assert.deepEqual(applyFixedDiscount(20, 0), 20);
});

test("applyFixedDiscount(9, 9) doit renvoyer 0", () => {
  assert.deepEqual(applyFixedDiscount(9, 9), 0);
});
