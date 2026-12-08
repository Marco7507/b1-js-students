import { wireProductPicker as exercise } from "../exercices/ex12.js";
import { assertEqual, text } from "./outils.js";

export async function verify() {
  await exercise();
  const picker = document.querySelector("#product-picker");
  assertEqual(text("#product-price"), "Choisissez un produit.");
  for (const [value, expected] of [["notebook", "Prix : 8 €"], ["pen", "Prix : 2 €"], ["", "Choisissez un produit."]]) {
    picker.value = value;
    picker.dispatchEvent(new Event("change"));
    assertEqual(text("#product-price"), expected);
  }
}
