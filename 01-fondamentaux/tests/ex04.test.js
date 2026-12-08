import test from "node:test";
import assert from "node:assert/strict";
import { getShippingFee } from "../exercices/ex04.js";

test("getShippingFee(49) doit renvoyer 5", () => {
  assert.deepEqual(getShippingFee(49), 5);
});

test("getShippingFee(50) doit renvoyer 0", () => {
  assert.deepEqual(getShippingFee(50), 0);
});

test("getShippingFee(85) doit renvoyer 0", () => {
  assert.deepEqual(getShippingFee(85), 0);
});
