import { wireDelegatedRemoval as exercise } from "../exercices/ex15.js";
import { assertEqual } from "./outils.js";

export async function verify() {
  await exercise();
  const list = document.querySelector("#products");
  list.firstElementChild.click();
  assertEqual(list.children.length, 2);
  list.insertAdjacentHTML("beforeend",
    '<li>Gomme <button type="button" data-action="remove"><span>Supprimer</span></button></li>');
  list.lastElementChild.querySelector("span").click();
  assertEqual(list.children.length, 2);
  list.querySelector("button").click();
  assertEqual(list.children.length, 1);
  assertEqual(list.firstElementChild.textContent.trim(), "Stylo Supprimer");
}
