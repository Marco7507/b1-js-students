import test from "node:test";
import assert from "node:assert/strict";
import { selectAffordableProducts } from "../exercices/ex17.js";

test("garde les objets complets et inclut le seuil", () => {
  const catalog = [{ title: "Sac", price: 20 }, { title: "Stylo", price: 3 }, { title: "Carnet", price: 8 }];
  const original = [...catalog];
  assert.deepEqual(selectAffordableProducts(catalog, 8), [original[1], original[2]]);
  assert.deepEqual(catalog, original);
});

test("renvoie un tableau vide quand rien ne correspond", () => {
  assert.deepEqual(selectAffordableProducts([{ title: "Sac", price: 20 }], 10), []);
});
