import test from "node:test";
import assert from "node:assert/strict";
import { printHollowFrame } from "../exercices/ex18.js";

test("affiche un rectangle de 6 colonnes et 4 lignes", context => {
  const log = context.mock.method(console, "log", () => {});

  printHollowFrame(6, 4);

  assert.deepEqual(log.mock.calls.map(call => call.arguments), [
    ["######"],
    ["#....#"],
    ["#....#"],
    ["######"],
  ]);
});

test("affiche une colonne entièrement pleine", context => {
  const log = context.mock.method(console, "log", () => {});

  printHollowFrame(1, 3);

  assert.deepEqual(log.mock.calls.map(call => call.arguments), [
    ["#"],
    ["#"],
    ["#"],
  ]);
});

test("affiche une seule ligne entièrement pleine", context => {
  const log = context.mock.method(console, "log", () => {});

  printHollowFrame(5, 1);

  assert.deepEqual(log.mock.calls.map(call => call.arguments), [
    ["#####"],
  ]);
});
