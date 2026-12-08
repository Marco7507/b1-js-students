import { renderProductCards as exercise } from "../exercices/ex17.js";
import { assertEqual } from "./outils.js";

export async function verify() {
  const marker = document.createElement("span");
  marker.className = "template-marker";
  document.querySelector("#product-card").content.querySelector("article").append(marker);
  const cards = () => [...document.querySelectorAll("#product-cards article")].map(card => [
    card.querySelector(".product-title").textContent, card.querySelector(".product-price").textContent,
  ]);
  await exercise([{ title: "Carnet", price: 8 }, { title: "<Stylo>", price: 2 }]);
  assertEqual(cards(), [["Carnet", "8 €"], ["<Stylo>", "2 €"]]);
  assertEqual(document.querySelectorAll("#product-cards .template-marker").length, 2);
  await exercise([{ title: "Gomme", price: 3 }]);
  assertEqual(cards(), [["Gomme", "3 €"]]);
  await exercise([]);
  assertEqual(cards(), []);
}
