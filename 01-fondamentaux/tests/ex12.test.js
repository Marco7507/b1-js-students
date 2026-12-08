import test from "node:test";
import assert from "node:assert/strict";
import { sendRestockAlerts } from "../exercices/ex12.js";

test("signale chaque stock bas dans l’ordre", () => {
  const names = [];
  sendRestockAlerts([
    { name: "Carnet", quantity: 2 },
    { name: "Stylo", quantity: 4 },
    { name: "Gomme", quantity: 0 },
  ], name => names.push(name));
  assert.deepEqual(names, ["Carnet", "Gomme"]);
});

test("ne prévient personne quand la liste est vide", () => {
  sendRestockAlerts([], () => assert.fail("Aucune alerte attendue"));
});
