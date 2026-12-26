import { asset } from "../utils/asset.js";
import { CATEGORIES, PRODUCTS } from "../data/products.js";
import { STORE } from "../config.js";
import { productCard } from "../components/productCard.js";
import { icons } from "../components/icons.js";

export function homePage() {
  return {
    title: "ForYou — женская одежда 48–62 в Омске",
    nav: "home",
    html: `
      <section class="hero">
        <div class="hero__text">
          <p class="eyebrow">Женская одежда · Омск</p>
          <h1>Стиль, который <em>выбираешь ты.</em></h1>
          <p class="lead">Женская одежда в размерах 48–62. Найди то, что подходит именно тебе.</p>
          <a class="button" href="#/catalog">Смотреть каталог ${icons.arrow}</a>
        </div>
        <figure class="hero__media">
          <img src="${asset("images/hero.svg")}" alt="Пальто, платье и блуза на вешалке в залитой светом арке" width="1000" height="1200" fetchpriority="high" />
          <figcaption>Демонстрационная иллюстрация</figcaption>
        </figure>
      </section>

      <section class="section" aria-labelledby="categories-title">
        <div class="section__head"><h2 id="categories-title">Категории</h2><p>Размеры 48–62</p></div>
        <ul class="categories">
          ${CATEGORIES.map((c) => `
            <li><a class="category" href="#/catalog?category=${c.id}">
              <span class="category__media"><img src="${asset(`images/${c.cover}-2.svg`)}" alt="" width="600" height="800" loading="lazy" decoding="async" /></span>
              <span class="category__name">${c.name}</span><span class="category__note">${c.note}</span>
            </a></li>`).join("")}
        </ul>
      </section>

      <section class="section" aria-labelledby="new-title">
        <div class="section__head"><h2 id="new-title">Новинки</h2><a class="text-button" href="#/catalog">Весь каталог</a></div>
        <div class="grid">${PRODUCTS.filter((p) => p.isNew).slice(0, 4).map(productCard).join("")}</div>
      </section>

      <section class="band" aria-labelledby="visit-title">
        <p class="eyebrow">Магазин в Омске</p>
        <h2 id="visit-title">Приходите примерить</h2>
        <p>${STORE.address}. ${STORE.delivery}</p>
        <a class="button button--light" href="#/about">О магазине</a>
      </section>`,
  };
}
