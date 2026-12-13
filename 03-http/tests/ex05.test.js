import { searchProducts as exercise } from "../exercices/ex05.js";
import { assertEqual, catalog } from "./outils.js";

export async function verify() {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async url => { calls.push(String(url)); return Response.json({products:catalog}); };
  try {
    assertEqual(await exercise("sac bleu"), catalog);
    assertEqual(calls, ["https://dummyjson.com/products/search?q=sac%20bleu"]);
  } finally {
    globalThis.fetch = original;
  }
}
