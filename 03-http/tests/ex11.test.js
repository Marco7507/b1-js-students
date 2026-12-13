import { updateProduct as exercise } from "../exercices/ex11.js";
import { assertEqual, recordFetch, captureError } from "./outils.js";

export async function verify() {
  const stored = { id: 1, title: "Carnet", price: 8 };
  const calls = await recordFetch(call => Response.json({ ...stored, ...call.body }), async () => {
    assertEqual(await exercise(1, { price: 12 }), { id: 1, title: "Carnet", price: 12 });
  });
  assertEqual(calls, [{ url: "https://dummyjson.com/products/1", method: "PATCH", type: "application/json", body: { price: 12 } }]);
  assertEqual(await captureError(() => Response.json({ message: "Product not found" }, { status: 404 }), () => exercise(999, { price: 1 })), "HTTP 404");
}
