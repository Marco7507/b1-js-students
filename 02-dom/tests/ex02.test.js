import { showMessage as exercise } from "../exercices/ex02.js";
import { assertEqual, text } from "./outils.js";

export async function verify() {
  await exercise("Bonjour");
  await exercise("Prêt");
  assertEqual(text("#message"), "Prêt");
}
