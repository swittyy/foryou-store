import { STORE } from "../config.js";
import { cart } from "../state/cart.js";
import { createDialog } from "../utils/dialog.js";
import { plural } from "../utils/format.js";
import { openCart } from "./cartDrawer.js";
import { openSearch } from "./searchDialog.js";
import { icons } from "./icons.js";

const LINKS = [
  ["#/", "home", "Главная"],
  ["#/catalog", "catalog", "Каталог"],
  ["#/about", "about", "О магазине"],
];

const links = () => LINKS.map(([href, key, label]) => `<a href="${href}" data-nav="${key}">${label}</a>`).join("");

export function renderHeader(root) {
  root.innerHTML = `
    <p class="demo-bar">Демонстрационный сайт: товары и цены не являются предложением магазина</p>
    <header class="site-header">
      <button class="icon-button menu-button" type="button" data-menu aria-haspopup="dialog" aria-label="Открыть меню">${icons.menu}</button>
      <a class="wordmark" href="#/" aria-label="ForYou — на главную">ForYou</a>
      <nav class="main-nav" aria-label="Основная навигация">${links()}</nav>
      <div class="header-actions">
        <button class="icon-button" type="button" data-search aria-haspopup="dialog" aria-label="Поиск">${icons.search}</button>
        <button class="icon-button cart-button" type="button" data-cart aria-haspopup="dialog">${icons.bag}<span class="cart-count" aria-hidden="true">0</span></button>
      </div>
    </header>`;

  const menu = createDialog("drawer drawer--left", "Меню");
  menu.innerHTML = `
    <div class="drawer__head"><span class="wordmark">ForYou</span><button class="icon-button" type="button" data-close aria-label="Закрыть меню">${icons.close}</button></div>
    <nav class="mobile-nav" aria-label="Мобильная навигация">${links()}</nav>
    <div class="drawer__foot"><a href="${STORE.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a><a href="${STORE.telegram}" target="_blank" rel="noopener noreferrer">Telegram</a><p>${STORE.address}</p></div>`;

  root.querySelector("[data-menu]").addEventListener("click", () => menu.showModal());
  root.querySelector("[data-search]").addEventListener("click", openSearch);
  root.querySelector("[data-cart]").addEventListener("click", openCart);

  const updateCount = () => {
    const count = cart.count();
    root.querySelector(".cart-count").textContent = count;
    root.querySelector("[data-cart]").setAttribute("aria-label", `Корзина, ${count} ${plural(count, ["товар", "товара", "товаров"])}`);
  };
  cart.subscribe(updateCount);
  updateCount();
}

export function setActiveNav(name) {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === name) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
