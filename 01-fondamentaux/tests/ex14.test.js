import test from "node:test";
import assert from "node:assert/strict";
import { countSavingsWeeks } from "../exercices/ex14.js";

test("s’arrête quand la cible est atteinte ou dépassée", () => {
  assert.equal(countSavingsWeeks(50, 20), 3);
  assert.equal(countSavingsWeeks(60, 20), 3);
});

test("saute la boucle quand la cible vaut zéro", () => {
  assert.equal(countSavingsWeeks(0, 20), 0);
});

test("compte les semaines quand les montants incluent des centimes", () => {
  assert.equal(countSavingsWeeks(0.90, 0.30), 3);
  assert.equal(countSavingsWeeks(0.91, 0.30), 4);
});
