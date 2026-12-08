import { wireHelpPanel as exercise } from "../exercices/ex11.js";
import { assertEqual } from "./outils.js";

export async function verify() {
  await exercise();
  const button = document.querySelector("#help-toggle");
  const panel = document.querySelector("#help-panel");
  assertEqual(panel.hidden, true);
  assertEqual(button.getAttribute("aria-expanded"), "false");
  button.click();
  assertEqual(panel.hidden, false);
  assertEqual(button.getAttribute("aria-expanded"), "true");
  button.click();
  assertEqual(panel.hidden, true);
  assertEqual(button.getAttribute("aria-expanded"), "false");
}
