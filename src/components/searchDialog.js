import { PRODUCTS } from "../data/products.js";
import { createDialog } from "../utils/dialog.js";
import { escapeHtml, formatPrice } from "../utils/format.js";
import { matches } from "../utils/search.js";
import { icons } from "./icons.js";

let dialog;

export function initSearch() {
  dialog = createDialog("search", "Поиск по каталогу");
  dialog.innerHTML = `
    <form role="search" novalidate>
      <label for="search-input">Поиск</label>
      <div class="search__row">
        <input id="search-input" type="search" autocomplete="off" placeholder="Платье, пальто, кардиган" />
        <button class="icon-button" type="button" data-close aria-label="Закрыть поиск">${icons.close}</button>
      </div>
    </form>
    <div class="search__results" aria-live="polite"></div>`;

  const input = dialog.querySelector("input");
  const results = dialog.querySelector(".search__results");

  input.addEventListener("input", () => {
    const query = input.value.trim();
    if (!query) return void (results.innerHTML = "");
    const found = PRODUCTS.filter((product) => matches(product, query));
    results.innerHTML = found.length
      ? `<ul>${found.slice(0, 6).map((p) => `<li><a href="#/product/${p.id}"><img src="${p.images[0]}" alt="" width="600" height="800" /><span>${p.name}<small>${formatPrice(p.price)} · демо</small></span></a></li>`).join("")}</ul>
         <a class="text-button" href="#/catalog?q=${encodeURIComponent(query)}">Все результаты: ${found.length}</a>`
      : `<p>По запросу «${escapeHtml(query)}» ничего не найдено.</p>`;
  });

  dialog.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    dialog.close();
    location.hash = `#/catalog?q=${encodeURIComponent(input.value.trim())}`;
  });
}

export function openSearch() {
  dialog.showModal();
  dialog.querySelector("input").select();
}
