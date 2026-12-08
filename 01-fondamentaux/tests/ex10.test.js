import test from "node:test";
import assert from "node:assert/strict";
import { countOccurrences as exercise } from "../exercices/ex10.js";

test("countOccurrences", () => {
  assert.deepEqual(exercise(["Sac","Stylo","Sac","sac"]), {Sac:2,Stylo:1,sac:1});
  assert.deepEqual(exercise([]), {});
  assert.deepEqual(exercise(["toString","toString"]), {toString:2});
});
