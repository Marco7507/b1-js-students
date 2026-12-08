import { appendProduct as exercise } from "../exercices/ex05.js";
import { assertEqual, listTexts } from "./outils.js";

export async function verify() {
  await exercise("Carnet");
  await exercise("Stylo");
  assertEqual(listTexts(), ["Carnet","Stylo"]);
}
