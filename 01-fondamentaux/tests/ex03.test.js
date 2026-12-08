import test from "node:test";
import assert from "node:assert/strict";
import { formatPriceLabel } from "../exercices/ex03.js";

test("formatPriceLabel(\"Carnet\", 8) doit renvoyer \"Carnet - 8 €\"", () => {
  assert.deepEqual(formatPriceLabel("Carnet", 8), "Carnet - 8 €");
});

test("formatPriceLabel(\"Stylo\", 0) doit renvoyer \"Stylo - 0 €\"", () => {
  assert.deepEqual(formatPriceLabel("Stylo", 0), "Stylo - 0 €");
});
