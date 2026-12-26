import { CATEGORIES } from "../data/products.js";

const normalize = (text) => text.toLocaleLowerCase("ru").replaceAll("ё", "е");

export function matches(product, query) {
  const category = CATEGORIES.find((c) => c.id === product.category)?.name ?? "";
  const haystack = normalize(`${product.name} ${product.color} ${category} ${product.description}`);
  return normalize(query).split(/\s+/).every((word) => haystack.includes(word));
}
