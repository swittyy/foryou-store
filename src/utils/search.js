import { PRODUCTS, findCategory } from "../data/products.js";

const normalize = (text) => String(text).toLocaleLowerCase("ru").replaceAll("ё", "е");
const tokens = (text) => normalize(text).match(/[a-zа-я0-9]+/g) ?? [];

// Very light Russian stemming: "кофты" and "чёрную" should still match.
const stem = (word) =>
  word.length > 3 ? word.replace(/(ами|ями|ого|его|ыми|ими|ая|яя|ое|ее|ый|ий|ой|ую|юю|ые|ие|ах|ях|ов|ев|ам|ям|а|я|ы|и|у|ю|о|е|ь)$/, "") : word;

// Allows a single typo (changed, missing, extra or swapped letter).
function near(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (i === a.length && i === b.length) return true;
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    a.slice(i + 1) === b.slice(i) ||
    a.slice(i) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  );
}

const STOP = new Set(["размер", "р", "руб", "рублей", "за", "на", "по", "в"]);

const index = new Map(
  PRODUCTS.map((p) => {
    const { name, keywords } = findCategory(p.category);
    return [p.id, {
      words: tokens(`${p.name} ${p.color} ${name} ${keywords}`),
      numbers: [p.price, ...p.sizes].map(String),
    }];
  }),
);

// Higher is better, 0 means no match. Every word of the query has to match.
export function score(product, query) {
  const { words, numbers } = index.get(product.id);
  const parts = tokens(query).filter((part) => !STOP.has(part));
  if (!parts.length) return 1;
  let total = 0;
  for (const part of parts) {
    if (/^\d+$/.test(part)) {
      if (!numbers.includes(part)) return 0;
      total += 3;
      continue;
    }
    const root = stem(part);
    if (words.some((word) => word.startsWith(root))) total += 3;
    else if (root.length > 3 && words.some((word) => near(root, word.slice(0, root.length)) || near(root, stem(word)))) total += 1;
    else return 0;
  }
  return total;
}

export const matches = (product, query) => score(product, query) > 0;

export const search = (query) =>
  PRODUCTS.map((product) => [product, score(product, query)])
    .filter(([, value]) => value)
    .sort((a, b) => b[1] - a[1])
    .map(([product]) => product);
