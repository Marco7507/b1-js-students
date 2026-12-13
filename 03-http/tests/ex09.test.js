import { loadPage as exercise } from "../exercices/ex09.js";
import { assertEqual } from "./outils.js";

export async function verify() {
  const original = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async url => {
    const address = new URL(url);
    assertEqual(address.origin + address.pathname, "https://dummyjson.com/products");
    const offset = Number(address.searchParams.get("skip"));
    calls.push([address.searchParams.get("limit"), address.searchParams.get("skip")]);
    const products = [{id:1},{id:2},{id:3}];
    return Response.json({products: products.slice(offset, offset + 2), total: products.length});
  };
  try {
    assertEqual(await exercise(1,2), {products:[{id:1},{id:2}],nextPage:2});
    assertEqual(await exercise(2,2), {products:[{id:3}],nextPage:null});
    assertEqual(calls,[["2","0"],["2","2"]]);
  } finally {
    globalThis.fetch = original;
  }
}
