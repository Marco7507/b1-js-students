import { showProductCount as exercise } from "../exercices/ex07.js";
import { assertEqual, text } from "./outils.js";

export async function verify() {
  for (const [names, expected] of [[[],"Aucun produit"],[["A"],"1 produit"],[["A","B"],"2 produits"]]) {
    await exercise(names); assertEqual(text("#message"), expected);
  }
}
