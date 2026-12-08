const instructions = [
  "Remplacez le texte de #heading par le texte reçu.",
  "Écrivez le message dans #message. Un nouvel appel remplace le précédent.",
  "Au clic sur #check, lisez #amount. Affichez « Saisissez un montant. » si vide ou « Montant : 12 € » pour 12 dans #message.",
  "Au clic, affichez « Livraison offerte » dès 50, « Frais : 5 € » sous 50 et « Montant manquant » si le champ est vide.",
  "Créez un li contenant le nom et ajoutez-le à la fin de #products.",
  "Remplacez la liste par un li par nom, dans le même ordre. Videz-la pour un tableau vide.",
  "Affichez « Aucun produit » pour zéro, « 1 produit » pour un et « N produits » sinon dans #message.",
  "Affichez la liste des noms dans #products. À chaque saisie dans #search, affichez uniquement les noms qui contiennent la saisie, sans tenir compte des majuscules. Ignorez aussi les espaces autour de la saisie. Une recherche vide rétablit la liste entière.",
  "Affichez chaque nom dans une ligne avec son propre bouton Supprimer. Affichez le nombre de lignes dans #message dès le départ, par exemple « 3 ». Au clic, retirez uniquement la ligne choisie et mettez le nombre à jour. Deux lignes peuvent avoir le même nom.",
  "Ajoutez la classe in-stock aux produits dont le stock est supérieur ou égal au minimum. Les quantités sont dans data-stock. Retirez la classe des autres produits, y compris si elle était présente lors d’un appel précédent.",
  "Au clic sur #help-toggle, ouvrez ou fermez le panneau #help-panel. Utilisez son attribut hidden et mettez à jour aria-expanded sur le bouton. Le panneau est fermé au départ.",
  "Écoutez les changements sur #product-picker. Affichez « Prix : 8 € » dans #product-price si l’option choisie porte data-price=\"8\". Affichez « Choisissez un produit. » au départ et chaque fois que la sélection est vide.",
  "Interceptez l’événement submit de #product-form et empêchez le rechargement. Lisez le champ name avec FormData et retirez les espaces autour du texte. Si le nom est vide, affichez « Saisissez un nom. » dans #form-message. Sinon, ajoutez un li à #products, affichez « Produit ajouté. » et réinitialisez le formulaire.",
  "Quand un bouton de #product-navigation a le focus, Flèche bas doit déplacer le focus au bouton suivant et Flèche haut au précédent. Rebouclez du dernier au premier et inversement. Empêchez le défilement pour ces deux touches.",
  "Ajoutez un seul écouteur de clic sur #products. Si le clic vient d’un bouton data-action=\"remove\" ou d’un élément à l’intérieur de ce bouton, retirez le li correspondant. Les clics ailleurs ne changent rien. Les lignes ajoutées plus tard doivent aussi fonctionner.",
  "Reliez #select-all aux cases de #product-selection. Cochez ou décochez toutes les cases quand la case générale change. Au départ et à chaque changement, affichez le nombre de cases cochées dans #selected-count. La case générale doit être cochée quand tout est sélectionné et indéterminée quand la sélection est partielle.",
  "Pour chaque produit, clonez le contenu du modèle #product-card. Remplissez .product-title et .product-price avec le titre et le prix au format « 8 € ». Insérez les cartes dans #product-cards. Chaque appel remplace les anciennes cartes, dans l’ordre du tableau.",
  "Au clic sur #compact-toggle, basculez la classe compact sur #catalog-preview et mettez à jour aria-pressed. Enregistrez « true » ou « false » dans localStorage avec la clé dom-ex18-compact. Au démarrage, appliquez la valeur enregistrée. Sans valeur, le mode compact est désactivé."
];
const demos = [
  async () => {
    const { renameHeading : exercise } = await import("./exercices/ex01.js");
    await exercise("Papeterie");
  },
  async () => {
    const { showMessage : exercise } = await import("./exercices/ex02.js");
    await exercise("Ouverture du catalogue");
  },
  async () => {
    const { wireCheckButton : exercise } = await import("./exercices/ex03.js");
    await exercise();
  },
  async () => {
    const { wireShippingCheck : exercise } = await import("./exercices/ex04.js");
    await exercise();
  },
  async () => {
    const { appendProduct : exercise } = await import("./exercices/ex05.js");
    await exercise("Carnet");
  },
  async () => {
    const { renderList : exercise } = await import("./exercices/ex06.js");
    await exercise(["Gomme","Stylo","Carnet"]);
  },
  async () => {
    const { showProductCount : exercise } = await import("./exercices/ex07.js");
    await exercise(["Carnet","Stylo"]);
  },
  async () => {
    const { wireSearch : exercise } = await import("./exercices/ex08.js");
    await exercise(["Stylo","Sac","Stylo rouge"]);
  },
  async () => {
    const { wireEditableList : exercise } = await import("./exercices/ex09.js");
    await exercise(["Sac","Carnet","Sac"]);
  },
  async () => {
    const { highlightAvailableProducts : exercise } = await import("./exercices/ex10.js");
    await exercise(2);
  },
  async () => {
    const { wireHelpPanel : exercise } = await import("./exercices/ex11.js");
    await exercise();
  },
  async () => {
    const { wireProductPicker : exercise } = await import("./exercices/ex12.js");
    await exercise();
  },
  async () => {
    const { wireProductForm : exercise } = await import("./exercices/ex13.js");
    await exercise();
  },
  async () => {
    const { wireProductNavigation : exercise } = await import("./exercices/ex14.js");
    await exercise();
    document.querySelector("#product-navigation button").focus();
  },
  async () => {
    const { wireDelegatedRemoval : exercise } = await import("./exercices/ex15.js");
    await exercise();
    document.querySelector("#products").insertAdjacentHTML("beforeend",
      '<li>Gomme <button type="button" data-action="remove"><span>Supprimer</span></button></li>');
  },
  async () => {
    const { wireBulkSelection : exercise } = await import("./exercices/ex16.js");
    await exercise();
  },
  async () => {
    const { renderProductCards : exercise } = await import("./exercices/ex17.js");
    await exercise([{ title: 'Carnet', price: 8 }, { title: 'Stylo', price: 2 }]);
  },
  async () => {
    const { wireCompactMode : exercise } = await import("./exercices/ex18.js");
    await exercise();
  }
];
const exerciseSelect = document.querySelector("#exercise-select");
const test = document.querySelector("#run-test");
const tryButton = document.querySelector("#try-code");
const status = document.querySelector("#status");
function resetExercise() {
  const fixture = document.querySelector("#fixture-" + exerciseSelect.value)
    ?? document.querySelector("#default-fixture");
  document.querySelector("#workbench").replaceChildren(fixture.content.cloneNode(true));
  document.querySelector("#instructions").textContent = instructions[exerciseSelect.selectedIndex];
  status.textContent = "";
}
async function run(runTest) {
  resetExercise();
  exerciseSelect.disabled = test.disabled = tryButton.disabled = true;
  try {
    if (runTest) {
      const number = exerciseSelect.value.padStart(2, "0");
      const module = await import("./tests/ex" + number + ".test.js");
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
// Chaque essai recharge la page pour exécuter la dernière version enregistrée des fichiers.
function reloadAndRun(runTest) {
  const params = new URLSearchParams({ exercice: exerciseSelect.value, action: runTest ? "test" : "essai" });
  location.search = params.toString();
}
function rememberExercise() {
  history.replaceState(null, "", "?exercice=" + exerciseSelect.value);
}
exerciseSelect.onchange = () => {
  resetExercise();
  rememberExercise();
};
tryButton.onclick = () => reloadAndRun(false);
test.onclick = () => reloadAndRun(true);

const params = new URLSearchParams(location.search);
const requested = params.get("exercice");
if ([...exerciseSelect.options].some(option => option.value === requested)) {
  exerciseSelect.value = requested;
}
const action = params.get("action");
rememberExercise();
resetExercise();
if (action === "test" || action === "essai") run(action === "test");
