import { wireEditableList as exercise } from "../exercices/ex09.js";
import { assertEqual, text, listTexts } from "./outils.js";

export async function verify() {
  await exercise(["Sac", "Carnet", "Sac"]);
  const buttons = document.querySelectorAll("#products button");
  assertEqual(buttons.length, 3);
  assertEqual(text("#message"), "3");
  buttons[2].click();
  assertEqual(listTexts().map(row => row.replace(/ *Supprimer$/, "")), ["Sac", "Carnet"]);
  assertEqual(text("#message"), "2");
}
