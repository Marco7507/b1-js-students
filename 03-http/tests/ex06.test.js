import { readSuccessfulResponse as exercise } from "../exercices/ex06.js";
import { assertEqual, catalog } from "./outils.js";

export async function verify() {
  assertEqual(await exercise(Response.json(catalog)), catalog);
  let message;
  try { await exercise(new Response(null,{status:404})); } catch (e) { message = e.message; }
  assertEqual(message,"HTTP 404");
}
