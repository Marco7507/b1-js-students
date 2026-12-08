import { wireCheckButton as exercise } from "../exercices/ex03.js";
import { assertEqual, text, setAmount, clickCheck } from "./outils.js";

export async function verify() {
  await exercise();
  clickCheck();
  assertEqual(text("#message"), "Saisissez un montant.");
  setAmount("12");
  clickCheck();
  assertEqual(text("#message"), "Montant : 12 €");
}
