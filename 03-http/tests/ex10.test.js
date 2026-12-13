import { createProduct as exercise } from "../exercices/ex10.js";
import { assertEqual, recordFetch, captureError } from "./outils.js";

export async function verify() {
  const product = { title: "Carnet", price: 8 };
  const calls = await recordFetch(call => Response.json({ id: 195, ...call.body }, { status: 201 }), async () => {
    assertEqual(await exercise(product), { id: 195, title: "Carnet", price: 8 });
  });
  assertEqual(calls, [{ url: "https://dummyjson.com/products/add", method: "POST", type: "application/json", body: product }]);
  assertEqual(await captureError(() => new Response("", { status: 500 }), () => exercise(product)), "HTTP 500");
}
