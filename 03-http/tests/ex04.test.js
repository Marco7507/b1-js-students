import { refreshProducts as exercise } from "../exercices/ex04.js";
import { assertEqual, catalog } from "./outils.js";

export async function verify() {
  let limit;
  let result;
  await exercise(async (n) => { limit = n; return catalog; }, (p) => { result = p; });
  assertEqual(limit, 3);
  assertEqual(result, catalog);
}
