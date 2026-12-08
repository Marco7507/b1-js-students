import test from "node:test";
import assert from "node:assert/strict";
import { listProductNames } from "../exercices/ex16.js";

test("extrait un titre par produit dans le même ordre", () => {
  assert.deepEqual(listProductNames([{ title: "Sac", price: 20 }, { title: "Stylo", price: 3 }, { title: "Sac", price: 18 }]), ["Sac", "Stylo", "Sac"]);
});

test("renvoie un tableau vide pour un catalogue vide", () => {
  assert.deepEqual(listProductNames([]), []);
});
