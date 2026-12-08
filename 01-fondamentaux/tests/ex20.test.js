import test from "node:test";
import assert from "node:assert/strict";
import { printZigzag } from "../exercices/ex20.js";

test("répète le motif en décalant la ligne du bas", context => {
  const log = context.mock.method(console, "log", () => {});

  printZigzag(9);

  assert.deepEqual(log.mock.calls.map(call => call.arguments), [
    ["*...*...*"],
    [".*.*.*.*."],
    ["..*...*.."],
  ]);
});

test("dessine aussi un motif interrompu au milieu", context => {
  const log = context.mock.method(console, "log", () => {});

  printZigzag(6);

  assert.deepEqual(log.mock.calls.map(call => call.arguments), [
    ["*...*."],
    [".*.*.*"],
    ["..*..."],
  ]);
});

test("affiche les trois lignes pour une seule colonne", context => {
  const log = context.mock.method(console, "log", () => {});

  printZigzag(1);

  assert.deepEqual(log.mock.calls.map(call => call.arguments), [
    ["*"],
    ["."],
    ["."],
  ]);
});
