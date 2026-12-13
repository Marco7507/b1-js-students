import { catalog } from "./tests/outils.js";
const instructions = ["Avec fetch, demandez /products/ID à DummyJSON puis renvoyez le produit après lecture JSON.", "Demandez /products?limit=N à DummyJSON. Renvoyez le tableau contenu dans products.", "Remplacez les lignes de #products par les noms et prix au format Carnet — 8. Respectez l’ordre.", "Appelez la fonction load avec la limite 3, attendez son tableau puis transmettez-le à render. Ces deux fonctions sont fournies en paramètres.", "Demandez /products/search?q= avec le terme encodé par encodeURIComponent, puis renvoyez products.", "Si response.ok est faux, levez une erreur avec le message HTTP suivi d’une espace et du statut. Sinon renvoyez les données JSON.", "Chargez trois produits avec load puis transmettez-les à render. Si le chargement lève une erreur, interceptez-la avec try...catch et affichez « Chargement impossible » dans #message. Quand le chargement réussit, videz #message. L’essai simule un serveur indisponible.", "Lancez les deux requêtes produits en parallèle. Renvoyez un tableau dans l’ordre des identifiants fournis, même si la seconde réponse arrive en premier.", "Les pages commencent à 1. Demandez les produits avec limit et skip. Renvoyez un objet {products, nextPage}. nextPage vaut null si aucun produit ne reste à charger, sinon elle vaut le numéro suivant.", "Créez un produit avec une requête POST vers /products/add. Envoyez le produit en JSON avec l’en-tête Content-Type: application/json, puis renvoyez le produit créé.", "Modifiez un produit avec une requête PATCH vers /products/ID. Envoyez seulement les propriétés à changer en JSON, puis renvoyez le produit modifié.", "Supprimez un produit avec une requête DELETE vers /products/ID, puis renvoyez la réponse : le produit avec isDeleted à true."];
const demos = [
  async () => {
    const { loadProduct : exercise } = await fresh("exercices/ex01.js");
    showData(await exercise(1));
  },
  async () => {
    const { loadProducts : exercise } = await fresh("exercices/ex02.js");
    showData(await exercise(3));
  },
  async () => {
    const { renderProducts : exercise } = await fresh("exercices/ex03.js");
    await exercise(catalog);
  },
  async () => {
    const { refreshProducts : exercise } = await fresh("exercices/ex04.js");
    const { loadProducts } = await fresh("exercices/ex02.js");
    const { renderProducts } = await fresh("exercices/ex03.js");
    await exercise(loadProducts, renderProducts);
  },
  async () => {
    const { searchProducts : exercise } = await fresh("exercices/ex05.js");
    showData(await exercise("phone"));
  },
  async () => {
    const { readSuccessfulResponse : exercise } = await fresh("exercices/ex06.js");
    showData(await exercise(await fetch("https://dummyjson.com/products/1")));
  },
  async () => {
    const { refreshProductsSafely : exercise } = await fresh("exercices/ex07.js");
    const { renderProducts } = await fresh("exercices/ex03.js");
    const unavailableServer = async () => {
      const response = await fetch("https://dummyjson.com/http/503");
      if (!response.ok) throw new Error("HTTP " + response.status);
      return (await response.json()).products;
    };
    await exercise(unavailableServer, renderProducts);
  },
  async () => {
    const { loadTwoProducts : exercise } = await fresh("exercices/ex08.js");
    showData(await exercise(2, 9));
  },
  async () => {
    const { loadPage : exercise } = await fresh("exercices/ex09.js");
    showData(await exercise(2, 3));
  },
  async () => {
    const { createProduct : exercise } = await fresh("exercices/ex10.js");
    showData(await exercise({ title: "Carnet", price: 8 }));
  },
  async () => {
    const { updateProduct : exercise } = await fresh("exercices/ex11.js");
    showData(await exercise(1, { price: 12 }));
  },
  async () => {
    const { deleteProduct : exercise } = await fresh("exercices/ex12.js");
    showData(await exercise(1));
  }
];
const exerciseSelect = document.querySelector("#exercise-select");
const test = document.querySelector("#run-test");
const tryButton = document.querySelector("#try-code");
const status = document.querySelector("#status");
function showData(value) {
  document.querySelector("#response-data").textContent = JSON.stringify(value, null, 2);
}
function resetExercise() {
  document.querySelector("#workbench").replaceChildren(document.querySelector("template").content.cloneNode(true));
  document.querySelector("#instructions").textContent = instructions[exerciseSelect.selectedIndex];
  status.textContent = "";
}
// Chaque essai importe les fichiers sous une adresse neuve, /v123/exercices/ex01.js par exemple.
// Le navigateur relit donc la dernière version enregistrée sans recharger la page.
// Le serveur ignore ce préfixe, et les imports relatifs des tests en héritent.
let version = 0;
const fresh = path => import("/v" + version + "/" + path);
async function run(runTest) {
  version = Date.now();
  resetExercise();
  exerciseSelect.disabled = test.disabled = tryButton.disabled = true;
  try {
    if (runTest) {
      const number = exerciseSelect.value.padStart(2, "0");
      const module = await fresh("tests/ex" + number + ".test.js");
      await module.verify();
      status.textContent = "Test réussi.";
    } else {
      await demos[exerciseSelect.selectedIndex]();
      status.textContent = "Essai terminé. Observez le résultat dans la page.";
    }
  } catch (error) {
    status.textContent = error.message;
  } finally {
    exerciseSelect.disabled = test.disabled = tryButton.disabled = false;
  }
}
function rememberExercise() {
  history.replaceState(null, "", "?exercice=" + exerciseSelect.value);
}
exerciseSelect.onchange = () => {
  resetExercise();
  rememberExercise();
};
tryButton.onclick = () => run(false);
test.onclick = () => run(true);

const requested = new URLSearchParams(location.search).get("exercice");
if ([...exerciseSelect.options].some(option => option.value === requested)) {
  exerciseSelect.value = requested;
}
rememberExercise();
resetExercise();
