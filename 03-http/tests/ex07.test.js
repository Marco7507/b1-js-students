import { refreshProductsSafely as exercise } from "../exercices/ex07.js";
import { assertEqual, catalog, text } from "./outils.js";

export async function verify() {
  let rendered;
  await exercise(async () => { throw new Error("HTTP 503"); }, (products) => { rendered = products; });
  assertEqual(text("#message"), "Chargement impossible");
  assertEqual(rendered, undefined);

  let limit;
  await exercise(async (n) => { limit = n; return catalog; }, (products) => { rendered = products; });
  assertEqual(limit, 3);
  assertEqual(rendered, catalog);
  assertEqual(text("#message"), "");
}
