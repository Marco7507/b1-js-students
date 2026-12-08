import test from "node:test";
import assert from "node:assert/strict";
import { calculateStockValue } from "../exercices/ex13.js";

test("additionne la valeur des articles", () => {
  assert.equal(calculateStockValue([{ price: 4, quantity: 2 }, { price: 3, quantity: 5 }]), 23);
});

test("renvoie zéro pour un stock vide ou des quantités nulles", () => {
  assert.equal(calculateStockValue([]), 0);
  assert.equal(calculateStockValue([{ price: 9, quantity: 0 }]), 0);
});
