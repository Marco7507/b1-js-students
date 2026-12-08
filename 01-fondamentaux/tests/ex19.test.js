import test from "node:test";
import assert from "node:assert/strict";
import { printPyramid } from "../exercices/ex19.js";

test("centre les quatre lignes de la pyramide", context => {
  const log = context.mock.method(console, "log", () => {});

  printPyramid(4);

  assert.deepEqual(log.mock.calls.map(call => call.arguments), [
    ["   *"],
    ["  ***"],
    [" *****"],
    ["*******"],
  ]);
});

test("adapte le dessin à une hauteur de trois", context => {
  const log = context.mock.method(console, "log", () => {});

  printPyramid(3);

  assert.deepEqual(log.mock.calls.map(call => call.arguments), [
    ["  *"],
    [" ***"],
    ["*****"],
  ]);
});

test("affiche une seule étoile pour une hauteur de un", context => {
  const log = context.mock.method(console, "log", () => {});

  printPyramid(1);

  assert.deepEqual(log.mock.calls.map(call => call.arguments), [
    ["*"],
  ]);
});
