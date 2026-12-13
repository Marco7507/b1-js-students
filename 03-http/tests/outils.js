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
