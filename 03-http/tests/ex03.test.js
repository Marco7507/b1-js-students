import { renderProducts as exercise } from "../exercices/ex03.js";
import { assertEqual, listTexts, catalog } from "./outils.js";

export async function verify() {
  await exercise(catalog);
  assertEqual(listTexts(), ["Carnet — 8","Stylo — 2"]);
  await exercise([]);
  assertEqual(listTexts(), []);
}
