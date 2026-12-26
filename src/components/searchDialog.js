import { CATEGORIES, PRODUCTS, findCategory, sizesText } from "../data/products.js";
import { createDialog } from "../utils/dialog.js";
import { escapeHtml, formatPrice, plural } from "../utils/format.js";
import { search } from "../utils/search.js";
import { icons } from "./icons.js";

let dialog;
let input;
let update;

const result = (p) => `
  <li><a class="hit" href="#/product/${p.id}">
    <span class="hit__media"><img src="${p.images[0]}" alt="" width="600" height="800" /></span>
    <span class="hit__name">${p.name}</span>
    <span class="hit__price">${formatPrice(p.price)}</span>
    <span class="hit__meta">${findCategory(p.category).name} · ${sizesText(p)}</span>
  </a></li>`;

export function initSearch() {
  dialog = createDialog("search", "Поиск по каталогу");
  dialog.innerHTML = `
    <div class="search__inner">
      <form role="search" novalidate>
        <div class="search__row">
          ${icons.search}
          <label class="visually-hidden" for="search-input">Поиск по каталогу</label>
          <input id="search-input" type="search" autocomplete="off" enterkeyhint="search" placeholder="Что ищем?" />
          <button class="text-button search__clear" type="button" hidden>Очистить</button>
          <button class="icon-button" type="button" data-close aria-label="Закрыть поиск">${icons.close}</button>
        </div>
      </form>
      <div class="search__chips" role="group" aria-label="Быстрый поиск">
        ${[...CATEGORIES.map((c) => c.name), "Размер 58", "Чёрное"].map((q) => `<button type="button" class="chip" data-query="${q}">${q}</button>`).join("")}
      </div>
      <p class="search__status" role="status"></p>
      <div class="search__results"></div>
    </div>`;

  input = dialog.querySelector("input");
  const form = dialog.querySelector("form");
  const results = dialog.querySelector(".search__results");
  const status = dialog.querySelector(".search__status");
  const clear = dialog.querySelector(".search__clear");

  update = () => {
    const query = input.value.trim();
    const found = query ? search(query) : PRODUCTS;
    clear.hidden = !input.value;
    status.textContent = !query
      ? "Все вещи"
      : found.length
        ? `Найдено: ${found.length} ${plural(found.length, ["модель", "модели", "моделей"])}`
        : "Ничего не найдено";
    results.innerHTML = found.length
      ? `<ul class="hits">${found.map(result).join("")}</ul>`
      : `<p class="search__empty">По запросу «${escapeHtml(query)}» ничего нет. Попробуйте «кофта», «пальто» или размер, например 52.</p>`;
    dialog.querySelectorAll("[data-query]").forEach((chip) => chip.setAttribute("aria-pressed", chip.dataset.query === query));
  };

  input.addEventListener("input", update);
  dialog.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-query]");
    if (chip) input.value = chip.dataset.query;
    else if (event.target === clear) input.value = "";
    else return;
    update();
    input.focus();
  });

  // Arrow keys move between the field and the results.
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const items = [input, ...results.querySelectorAll("a")];
    const current = items.indexOf(document.activeElement);
    if (current < 0) return;
    event.preventDefault();
    items[(current + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    dialog.close();
    location.hash = `#/catalog?q=${encodeURIComponent(input.value.trim())}`;
  });
}

export function openSearch() {
  update();
  dialog.showModal();
  input.select();
}
