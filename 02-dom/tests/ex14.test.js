import { wireProductNavigation as exercise } from "../exercices/ex14.js";
import { assertEqual } from "./outils.js";

export async function verify() {
  await exercise();
  const buttons = [...document.querySelectorAll("#product-navigation button")];
  buttons[0].focus();
  function press(key, expected, prevented = true) {
    const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
    document.activeElement.dispatchEvent(event);
    assertEqual(buttons.indexOf(document.activeElement), expected);
    assertEqual(event.defaultPrevented, prevented);
  }
  press("ArrowUp", 2);
  press("ArrowDown", 0);
  press("ArrowDown", 1);
  press("Enter", 1, false);
}
