import { startPage as exercise } from "../exercices/ex05.js";
import { filterByTime } from "../exercices/ex02.js";
import { assertEqual, clickCheck, names, recipes, setTime, settle, text, runInNode } from "./outils.js";

// Lance startPage avec un chargement et un affichage contrôlés, et note chaque affichage.
async function start() {
  const renders = [];
  await exercise(async () => recipes, shown => renders.push(names(shown)));
  await settle();
  return renders;
}

// Saisit value, clique sur Filtrer et laisse le temps à un écouteur async de se terminer.
async function filter(value) {
  setTime(value);
  clickCheck();
  await settle();
}

// Le résultat attendu vient de votre filterByTime : une erreur de l’exercice 02 n’est pas comptée deux fois.
const expected = value => names(filterByTime(recipes, value));

export const checks = [
  {
    name: "Charge les recettes puis les affiche toutes",
    points: 1,
    async run() {
      assertEqual(await start(), [names(recipes)]);
    }
  },
  {
    name: "À chaque clic sur Filtrer, filtre toutes les recettes chargées avec le temps saisi",
    points: 1,
    async run() {
      const renders = await start();
      await filter("30");
      await filter("30");
      await filter("75");
      assertEqual(renders.slice(1), [expected("30"), expected("30"), expected("75")]);
    }
  },
  {
    name: "Champ vidé, un clic réaffiche toutes les recettes",
    points: 1,
    async run() {
      const renders = await start();
      await filter("30");
      await filter("");
      assertEqual(renders.length, 3, "nombre d’affichages, un au chargement puis un par clic");
      assertEqual(renders.at(-1), expected(""));
    }
  },
  {
    name: "Affiche « Chargement impossible » dans #status quand load lève une erreur",
    points: 1,
    bonus: true,
    async run() {
      try {
        await exercise(async () => { throw new Error("HTTP 503"); }, () => {});
      } catch {
        throw new Error("l’erreur de load n’est pas interceptée");
      }
      await settle();
      assertEqual(text("#status"), "Chargement impossible");
    }
  }
];

await runInNode(checks, true);
