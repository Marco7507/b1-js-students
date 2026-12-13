import { loadProduct as exercise } from "../exercices/ex01.js";
import { assertEqual } from "./outils.js";

export async function verify() {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async url => { calls.push(String(url)); return Response.json({title:"Carnet",price:8}); };
  try {
    const product = await exercise(7);
    assertEqual(product, {title:"Carnet",price:8});
    assertEqual(calls, ["https://dummyjson.com/products/7"]);
  } finally {
    globalThis.fetch = original;
  }
}
