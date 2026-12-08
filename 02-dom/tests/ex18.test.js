import { wireCompactMode as exercise } from "../exercices/ex18.js";
import { assertEqual } from "./outils.js";

export async function verify() {
  const key = "dom-ex18-compact";
  const previous = localStorage.getItem(key);
  const button = document.querySelector("#compact-toggle");
  const catalog = document.querySelector("#catalog-preview");
  try {
    localStorage.setItem(key, "true");
    await exercise();
    assertEqual(catalog.classList.contains("compact"), true);
    assertEqual(button.getAttribute("aria-pressed"), "true");
    button.click();
    assertEqual(catalog.classList.contains("compact"), false);
    assertEqual(button.getAttribute("aria-pressed"), "false");
    assertEqual(localStorage.getItem(key), "false");
    button.click();
    assertEqual(localStorage.getItem(key), "true");
  } finally {
    if (previous === null) localStorage.removeItem(key);
    else localStorage.setItem(key, previous);
  }
}
