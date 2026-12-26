import { CATEGORIES, PRODUCTS } from "../data/products.js";
import { SIZES } from "../config.js";
import { favorites } from "../state/favorites.js";
import { productCard } from "../components/productCard.js";
import { escapeHtml, plural } from "../utils/format.js";
import { matches } from "../utils/search.js";

const SORTS = {
  featured: ["По умолчанию", () => 0],
  new: ["Сначала новинки", (a, b) => Number(b.isNew) - Number(a.isNew)],
  "price-asc": ["Сначала дешевле", (a, b) => a.price - b.price],
  "price-desc": ["Сначала дороже", (a, b) => b.price - a.price],
};

function select(params) {
  const { category, size, q, sort, fav } = Object.fromEntries(params);
  return PRODUCTS.filter(
    (p) =>
      (!category || (category === "new" ? p.isNew : p.category === category)) &&
      (!size || p.sizes.includes(Number(size))) &&
      (!q || matches(p, q)) &&
      (!fav || favorites.has(p.id)),
  ).sort((SORTS[sort] ?? SORTS.featured)[1]);
}

export function catalogPage(_, params) {
  const option = (value, label, current) => `<option value="${value}" ${value === current ? "selected" : ""}>${label}</option>`;
  const categories = [{ id: "", name: "Все" }, ...CATEGORIES];

  return {
    title: "Каталог — ForYou",
    nav: "catalog",
    html: `
      <section class="section">
        <p class="eyebrow">Демонстрационный ассортимент</p>
        <h1>Каталог</h1>
        <div class="filters">
          <div class="chips" role="group" aria-label="Категория">
            ${categories.map((c) => `<button type="button" class="chip" data-category="${c.id}">${c.name}</button>`).join("")}
          </div>
          <div class="controls">
            <label class="field field--search">Поиск<input type="search" name="q" autocomplete="off" value="${escapeHtml(params.get("q") ?? "")}" /></label>
            <label class="field">Размер<select name="size">${option("", "Все размеры", params.get("size") ?? "")}${SIZES.map((s) => option(String(s), s, params.get("size"))).join("")}</select></label>
            <label class="field">Сортировка<select name="sort">${Object.entries(SORTS).map(([key, [label]]) => option(key, label, params.get("sort"))).join("")}</select></label>
            <label class="check"><input type="checkbox" name="fav" ${params.get("fav") ? "checked" : ""} /> Только избранное</label>
          </div>
        </div>
        <p class="results-count" role="status"></p>
        <h2 class="visually-hidden">Товары</h2>
        <div class="grid" data-grid></div>
      </section>`,

    mount(root) {
      const grid = root.querySelector("[data-grid]");

      const update = () => {
        const found = select(params);
        root.querySelector(".results-count").textContent = `${found.length} ${plural(found.length, ["модель", "модели", "моделей"])}`;
        grid.innerHTML = found.length
          ? found.map(productCard).join("")
          : `<div class="empty"><p class="empty__title">Ничего не нашлось</p><p>Попробуйте изменить фильтры или запрос.</p><button type="button" class="button" data-reset>Сбросить фильтры</button></div>`;
        root.querySelectorAll("[data-category]").forEach((chip) => {
          chip.setAttribute("aria-pressed", chip.dataset.category === (params.get("category") ?? ""));
        });
      };

      // Keep filters in the address so Back and shared links work,
      // without re-rendering the page and losing keyboard focus.
      const set = (key, value) => {
        if (value) params.set(key, value);
        else params.delete(key);
        const query = params.toString();
        history.replaceState(null, "", `#/catalog${query ? `?${query}` : ""}`);
        update();
      };

      root.querySelector(".filters").addEventListener("input", ({ target }) => {
        if (target.name) set(target.name, target.type === "checkbox" ? target.checked && "1" : target.value);
      });
      root.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-category]");
        if (chip) set("category", chip.dataset.category);
        if (event.target.closest("[data-reset]")) location.hash = `#/catalog?reset=${Date.now()}`;
      });

      const onFavorites = () => params.get("fav") && update();
      document.addEventListener("favorites:change", onFavorites);
      update();
      return () => document.removeEventListener("favorites:change", onFavorites);
    },
  };
}
