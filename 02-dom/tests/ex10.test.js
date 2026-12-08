import { highlightAvailableProducts as exercise } from "../exercices/ex10.js";
import { assertEqual } from "./outils.js";

export async function verify() {
  const markedItems = () => [...document.querySelectorAll("#stock-list .in-stock")].map(item => item.dataset.stock);
  await exercise(2);
  assertEqual(markedItems(), ["2", "7"]);
  await exercise(7);
  assertEqual(markedItems(), ["7"]);
  await exercise(8);
  assertEqual(markedItems(), []);
}
