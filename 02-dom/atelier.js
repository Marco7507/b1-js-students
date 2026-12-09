const instructions = [
  "La fonction reçoit un texte. Remplacez le texte du titre de la zone d’exercice, l’élément d’identifiant heading (#heading), par ce texte.\n\nExemple : au départ, le titre affiche « Le catalogue ». Après renameHeading(\"Papeterie\"), il affiche « Papeterie ».",
  "La fonction reçoit un message. Affichez-le dans le paragraphe #message, sous le bouton Vérifier.\n\nSi la fonction est appelée une deuxième fois, le nouveau message remplace l’ancien : il ne s’ajoute pas à la suite.\n\nExemple : après showMessage(\"Bonjour\") puis showMessage(\"Prêt\"), le paragraphe contient seulement « Prêt ».",
  "La zone d’exercice contient un champ Montant (#amount), un bouton Vérifier (#check) et un paragraphe #message. La fonction ne reçoit rien : elle branche un écouteur de clic sur le bouton.\n\nÀ chaque clic, lisez la valeur du champ et écrivez dans #message :\n– « Saisissez un montant. » si le champ est vide ;\n– sinon « Montant : », le nombre, une espace et « € ». Pour 12, le message est « Montant : 12 € ».\n\nPour essayer : cliquez sur « Essayer mon code », puis tapez un montant et cliquez sur Vérifier.",
  "Même zone qu’à l’exercice 03 : un champ #amount, un bouton Vérifier (#check) et un paragraphe #message. Branchez un écouteur de clic sur le bouton.\n\nÀ chaque clic, lisez le montant et écrivez dans #message :\n– « Montant manquant » si le champ est vide ;\n– « Frais : 5 € » si le montant est inférieur à 50 ;\n– « Livraison offerte » si le montant vaut 50 ou plus.\n\nExemple : 49 donne « Frais : 5 € » et 50 donne « Livraison offerte ».",
  "La fonction reçoit le nom d’un produit. Créez un élément li dont le texte est ce nom, puis ajoutez-le à la fin de la liste #products. Les lignes déjà présentes restent en place.\n\nExemple : après appendProduct(\"Carnet\") puis appendProduct(\"Stylo\"), la liste affiche Carnet puis Stylo.",
  "La fonction reçoit un tableau de noms. Affichez ces noms dans la liste #products : un élément li par nom, dans l’ordre du tableau.\n\nLa liste doit montrer uniquement les noms reçus. Elle peut contenir les lignes d’un appel précédent : videz-la d’abord, par exemple avec list.textContent = \"\", puis ajoutez les nouvelles lignes avec une boucle.\n\nExemple : renderList([\"A\", \"B\"]) affiche A et B. Un nouvel appel renderList([\"C\"]) affiche seulement C. renderList([]) laisse la liste vide.\n\nDifférence avec l’exercice 05 : ex05 ajoute une ligne à la liste, ex06 remplace toute la liste.",
  "La fonction reçoit un tableau de noms de produits. Écrivez dans #message combien il y en a :\n– « Aucun produit » si le tableau est vide ;\n– « 1 produit » s’il contient un seul nom ;\n– sinon le nombre, une espace et « produits », par exemple « 2 produits » ou « 5 produits ».\n\nLe nombre d’éléments d’un tableau se lit avec names.length.",
  "Bonus. La fonction reçoit un tableau de noms. Affichez d’abord tous les noms dans la liste #products, un li par nom.\n\nEnsuite, à chaque frappe dans le champ Rechercher (#search, événement input), réaffichez la liste avec seulement les noms qui contiennent le texte saisi.\n– La recherche ignore les majuscules : « STY » et « sty » trouvent « Stylo ».\n– Elle ignore les espaces au début et à la fin de la saisie : « sty » et «  sty  » donnent le même résultat.\n– Un champ vide affiche de nouveau tous les noms.\n\nExemple avec [\"Stylo\", \"Sac\", \"Stylo rouge\"] : la saisie « sty » garde Stylo et Stylo rouge.",
  "Bonus. La fonction reçoit un tableau de noms. Pour chaque nom, ajoutez à la liste #products une ligne li qui contient le nom, une espace, puis un bouton « Supprimer ».\n\nUn clic sur un bouton Supprimer retire sa propre ligne, et seulement elle. Deux lignes peuvent porter le même nom : retrouvez la ligne à retirer à partir du bouton cliqué, pas à partir du nom.\n\nDans #message, affichez le nombre de lignes de la liste : dès l’appel de la fonction, puis après chaque suppression.\n\nExemple avec [\"Sac\", \"Carnet\", \"Sac\"] : #message affiche « 3 ». Un clic sur le dernier bouton retire le second Sac et #message affiche « 2 ».",
  "La zone d’exercice affiche la liste #stock-list. Chaque li indique sa quantité en stock dans l’attribut data-stock, par exemple <li data-stock=\"2\">.\n\nLa fonction reçoit un minimum. Pour chaque li, comparez sa quantité au minimum :\n– si la quantité est supérieure ou égale au minimum, ajoutez la classe in-stock ;\n– sinon, retirez la classe in-stock.\n\nLa fonction peut être appelée plusieurs fois : une ligne marquée lors d’un appel précédent doit perdre la classe si elle n’atteint plus le minimum.\n\nExemple : avec 2, Carnet (2) et Stylo (7) sont marqués. Avec 7, seul Stylo l’est. item.dataset.stock donne le texte \"2\" : convertissez-le avec Number().",
  "La zone d’exercice contient un bouton #help-toggle et un paragraphe d’aide #help-panel, caché au départ par son attribut hidden.\n\nBranchez un écouteur de clic sur le bouton. Chaque clic inverse l’état du panneau : caché, il devient visible ; visible, il est de nouveau caché. Utilisez la propriété panel.hidden, qui vaut true ou false.\n\nMettez aussi à jour l’attribut aria-expanded du bouton : \"true\" quand le panneau est visible, \"false\" quand il est caché. Cet attribut annonce l’état du panneau aux lecteurs d’écran.",
  "La zone d’exercice contient une liste déroulante #product-picker et un paragraphe #product-price. Chaque option de produit porte son prix dans l’attribut data-price, par exemple <option value=\"notebook\" data-price=\"8\">Carnet</option>. La première option, « Choisir… », a une valeur vide.\n\nDès l’appel de la fonction, affichez « Choisissez un produit. » dans #product-price. Ensuite, à chaque changement de sélection (événement change) :\n– si un produit est choisi, affichez « Prix : », son prix, une espace et « € », par exemple « Prix : 8 € » pour Carnet ;\n– si la valeur de la liste est vide, affichez de nouveau « Choisissez un produit. ».\n\nL’option choisie est picker.selectedOptions[0] et son prix se lit avec option.dataset.price.",
  "La zone d’exercice contient un formulaire #product-form avec un champ name et un bouton Ajouter, un paragraphe #form-message et une liste #products vide.\n\nÉcoutez l’événement submit du formulaire et appelez event.preventDefault() pour que la page ne se recharge pas. À chaque envoi, lisez le champ name avec FormData, puis retirez les espaces au début et à la fin avec trim().\n– Si le nom est vide, affichez « Saisissez un nom. » dans #form-message et n’ajoutez rien.\n– Sinon, ajoutez un li avec ce nom à la fin de #products, affichez « Produit ajouté. » dans #form-message et videz le formulaire avec form.reset().\n\nExemple : l’envoi de «   Carnet » ajoute la ligne « Carnet ».",
  "La liste #product-navigation contient trois boutons : Carnet, Stylo et Gomme. Écoutez l’événement keydown. Quand l’un de ces boutons a le focus :\n– Flèche bas (event.key vaut \"ArrowDown\") donne le focus au bouton suivant ; depuis Gomme, le focus revient à Carnet ;\n– Flèche haut (\"ArrowUp\") donne le focus au bouton précédent ; depuis Carnet, il passe à Gomme.\n\nPour ces deux touches seulement, appelez event.preventDefault() pour que la page ne défile pas. Les autres touches, comme Entrée, gardent leur comportement normal.\n\nbutton.focus() donne le focus à un bouton. Pour essayer : cliquez sur « Essayer mon code », puis utilisez les flèches du clavier.",
  "La liste #products contient des lignes. Chaque ligne a un bouton Supprimer, marqué data-action=\"remove\", qui contient un span avec le texte.\n\nAjoutez un seul écouteur de clic, sur la liste elle-même et non sur chaque bouton. Au clic, event.target est l’élément cliqué : le bouton, ou le span à l’intérieur du bouton. event.target.closest('[data-action=\"remove\"]') remonte jusqu’au bouton, ou renvoie null si le clic n’a pas eu lieu dans un bouton Supprimer.\n– Si le bouton est trouvé, retirez le li qui le contient.\n– Sinon, par exemple pour un clic sur le nom du produit, ne changez rien.\n\nComme l’écouteur est posé sur la liste, il fonctionne aussi pour les lignes ajoutées après l’appel de la fonction. L’essai ajoute une ligne Gomme pour le vérifier.",
  "La zone d’exercice contient une case « Tout sélectionner » (#select-all), trois cases de produits dans #product-selection et un compteur #selected-count.\n– Quand la case « Tout sélectionner » change, cochez toutes les cases de produits si elle est cochée, décochez-les sinon.\n– Quand une case de produit change, mettez à jour la case « Tout sélectionner » : cochée si les trois produits sont cochés, indéterminée si une partie seulement l’est, décochée si aucun ne l’est. L’état indéterminé, ni coché ni décoché, s’obtient avec la propriété indeterminate à true.\n– Dès l’appel de la fonction, puis après chaque changement, écrivez dans #selected-count le nombre de produits cochés, par exemple « 1 ».\n\nÉcoutez l’événement change, déclenché à chaque fois qu’une case est cochée ou décochée.",
  "La fonction reçoit un tableau de produits, par exemple [{ title: \"Carnet\", price: 8 }]. La zone d’exercice contient un conteneur #product-cards et un modèle <template id=\"product-card\"> qui décrit une carte : un article avec un titre .product-title et un paragraphe .product-price.\n\nVidez d’abord #product-cards : chaque appel remplace les cartes du précédent. Ensuite, pour chaque produit, dans l’ordre du tableau :\n– copiez le contenu du modèle avec template.content.cloneNode(true) ;\n– dans cette copie, écrivez le titre dans .product-title et le prix suivi d’une espace et de « € » dans .product-price, par exemple « 8 € » ;\n– ajoutez la copie dans #product-cards.\n\nUn tableau vide laisse le conteneur vide. Utilisez textContent : un titre comme « <Stylo> » doit s’afficher tel quel.",
  "La zone d’exercice contient un bouton #compact-toggle et une liste #catalog-preview. Le mode compact consiste à mettre la classe compact sur la liste. Le navigateur s’en souvient d’une visite à l’autre grâce à localStorage, sous la clé \"dom-ex18-compact\".\n– Au démarrage, c’est-à-dire dès l’appel de la fonction, lisez cette clé. Si elle vaut \"true\", activez le mode compact. Sinon, y compris quand la clé n’existe pas, laissez-le désactivé.\n– À chaque clic sur le bouton, inversez le mode, puis enregistrez \"true\" ou \"false\" sous la même clé.\n– Dans tous les cas, l’attribut aria-pressed du bouton vaut \"true\" quand le mode compact est actif et \"false\" sinon.\n\nPour essayer : activez le mode compact, puis cliquez de nouveau sur « Essayer mon code ». La liste doit rester compacte."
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
