import { renameHeading as exercise } from "../exercices/ex01.js";
import { assertEqual, text } from "./outils.js";

export async function verify() {
  await exercise("Papeterie");
  assertEqual(text("#heading"), "Papeterie");
}
