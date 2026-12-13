import { loadProducts as exercise } from "../exercices/ex02.js";
import { assertEqual, catalog } from "./outils.js";

export async function verify() {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async url => { calls.push(String(url)); return Response.json({products:catalog}); };
  try {
    assertEqual(await exercise(2), catalog);
    assertEqual(calls, ["https://dummyjson.com/products?limit=2"]);
  } finally {
    globalThis.fetch = original;
  }
}
