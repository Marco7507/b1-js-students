import test from "node:test";
import assert from "node:assert/strict";
import { listLowStockNames } from "../exercices/ex15.js";

test("parcourt les noms et inclut le seuil", () => {
  assert.deepEqual(listLowStockNames({ Carnet: 2, Stylo: 6, Gomme: 0 }, 2), ["Carnet", "Gomme"]);
});

test("renvoie un tableau vide quand aucun stock ne correspond", () => {
  assert.deepEqual(listLowStockNames({ Carnet: 3 }, 2), []);
  assert.deepEqual(listLowStockNames({}, 2), []);
});
