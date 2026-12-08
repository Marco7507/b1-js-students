import { wireBulkSelection as exercise } from "../exercices/ex16.js";
import { assertEqual, text } from "./outils.js";

export async function verify() {
  await exercise();
  const master = document.querySelector("#select-all");
  const items = [...document.querySelectorAll("#product-selection input")];
  assertEqual(text("#selected-count"), "0");
  items[1].click();
  assertEqual(master.checked, false);
  assertEqual(master.indeterminate, true);
  assertEqual(text("#selected-count"), "1");
  master.click();
  assertEqual(items.map(item => item.checked), [true, true, true]);
  assertEqual(master.checked, true);
  assertEqual(master.indeterminate, false);
  assertEqual(text("#selected-count"), "3");
  master.click();
  assertEqual(items.map(item => item.checked), [false, false, false]);
  assertEqual(text("#selected-count"), "0");
}
