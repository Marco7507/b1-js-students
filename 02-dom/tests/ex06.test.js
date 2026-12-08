import { renderList as exercise } from "../exercices/ex06.js";
import { assertEqual, listTexts } from "./outils.js";

export async function verify() {
  await exercise(["A","B"]);
  assertEqual(listTexts(), ["A","B"]);
  await exercise(["C"]);
  assertEqual(listTexts(), ["C"]);
  await exercise([]);
  assertEqual(listTexts(), []);
}
