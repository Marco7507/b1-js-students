import { deleteProduct as exercise } from "../exercices/ex12.js";
import { assertEqual, recordFetch, captureError } from "./outils.js";

export async function verify() {
  const deleted = { id: 2, title: "Stylo", price: 2, isDeleted: true, deletedOn: "2026-12-14T10:00:00.000Z" };
  const calls = await recordFetch(() => Response.json(deleted), async () => {
    assertEqual(await exercise(2), deleted);
  });
  assertEqual(calls, [{ url: "https://dummyjson.com/products/2", method: "DELETE", type: null, body: null }]);
  assertEqual(await captureError(() => Response.json({ message: "Product not found" }, { status: 404 }), () => exercise(999)), "HTTP 404");
}
