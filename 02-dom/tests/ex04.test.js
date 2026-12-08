import { wireShippingCheck as exercise } from "../exercices/ex04.js";
import { assertEqual, text, setAmount, clickCheck } from "./outils.js";

export async function verify() {
  await exercise();
  for (const [value, message] of [["49","Frais : 5 €"],["50","Livraison offerte"],["","Montant manquant"]]) {
    setAmount(value); clickCheck(); assertEqual(text("#message"), message);
  }
}
