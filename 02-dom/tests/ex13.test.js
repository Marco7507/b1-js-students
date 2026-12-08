import { wireProductForm as exercise } from "../exercices/ex13.js";
import { assertEqual, text, listTexts } from "./outils.js";

export async function verify() {
  await exercise();
  const form = document.querySelector("#product-form");
  const input = form.elements.namedItem("name");
  function submit(value) {
    input.value = value;
    const event = new SubmitEvent("submit", { bubbles: true, cancelable: true });
    form.dispatchEvent(event);
    assertEqual(event.defaultPrevented, true);
  }
  submit("   ");
  assertEqual(text("#form-message"), "Saisissez un nom.");
  assertEqual(listTexts(), []);
  submit("  Carnet ");
  assertEqual(listTexts(), ["Carnet"]);
  assertEqual(text("#form-message"), "Produit ajouté.");
  assertEqual(input.value, "");
  submit("Stylo");
  assertEqual(listTexts(), ["Carnet", "Stylo"]);
}
