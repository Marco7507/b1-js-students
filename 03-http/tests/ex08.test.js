import { loadTwoProducts as exercise } from "../exercices/ex08.js";
import { assertEqual } from "./outils.js";

export async function verify() {
  const original = globalThis.fetch;
  const requests = new Map();
  globalThis.fetch = url => new Promise(resolve => requests.set(String(url), resolve));
  try {
    const result = exercise(2, 9);
    await new Promise(resolve => setTimeout(resolve, 0));
    const base = "https://dummyjson.com/products/";
    assertEqual([...requests.keys()].sort(), [base + "2", base + "9"]);
    requests.get(base + "9")(Response.json({id:9}));
    requests.get(base + "2")(Response.json({id:2}));
    assertEqual(await result, [{id:2},{id:9}]);
  } finally {
    globalThis.fetch = original;
  }
}
