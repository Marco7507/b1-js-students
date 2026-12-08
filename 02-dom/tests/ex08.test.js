import { wireSearch as exercise } from "../exercices/ex08.js";
import { assertEqual, listTexts } from "./outils.js";

export async function verify() {
  await exercise(["Stylo", "Sac", "Stylo rouge"]);
  assertEqual(listTexts(), ["Stylo", "Sac", "Stylo rouge"]);
  const field = document.querySelector("#search");
  for (const [value, result] of [[" STY ", ["Stylo", "Stylo rouge"]], ["?", []], ["", ["Stylo", "Sac", "Stylo rouge"]]]) {
    field.value = value;
    field.dispatchEvent(new Event("input"));
    assertEqual(listTexts(), result);
  }
}
