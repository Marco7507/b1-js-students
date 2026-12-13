function valuesMatch(actual, expected) {
  if (Object.is(actual, expected)) return true;
  if (actual === null || expected === null || typeof actual !== "object" || typeof expected !== "object") {
    return false;
  }

  if (Array.isArray(actual) !== Array.isArray(expected)) return false;
  if (Array.isArray(expected) && actual.length !== expected.length) return false;

  const keys = Object.keys(expected);
  return Object.keys(actual).length === keys.length
    && keys.every(key => Object.hasOwn(actual, key) && valuesMatch(actual[key], expected[key]));
}

export function assertEqual(actual, expected) {
  if (!valuesMatch(actual, expected)) {
    throw new Error("Attendu : " + JSON.stringify(expected) + " | obtenu : " + JSON.stringify(actual));
  }
}
export const text = selector => document.querySelector(selector).textContent;
export const listTexts = () => Array.from(document.querySelectorAll("#products li"), li => li.textContent);
export const setAmount = value => { document.querySelector("#amount").value = value; };
export const clickCheck = () => document.querySelector("#check").click();
export const catalog = [{title:"Carnet",price:8},{title:"Stylo",price:2}];

// Remplace fetch le temps de run, et note chaque requête : adresse, méthode,
// type du corps et corps relu en JSON. reply reçoit la requête notée.
export async function recordFetch(reply, run) {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (url, options = {}) => {
    const type = new Headers(options.headers).get("content-type");
    let body = options.body ?? null;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch { /* corps non JSON, gardé tel quel */ }
    }
    const call = { url: String(url), method: (options.method ?? "GET").toUpperCase(), type, body };
    calls.push(call);
    return reply(call);
  };
  try {
    await run();
  } finally {
    globalThis.fetch = original;
  }
  return calls;
}

// Renvoie le message de l’erreur levée par run quand le serveur répond reply.
export async function captureError(reply, run) {
  let message = "aucune erreur levée";
  await recordFetch(reply, async () => {
    try {
      await run();
    } catch (error) {
      message = error.message;
    }
  });
  return message;
}
