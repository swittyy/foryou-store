import { asset } from "../utils/asset.js";
import { STORE } from "../config.js";

export function aboutPage() {
  return {
    title: "О магазине — ForYou",
    nav: "about",
    html: `
      <section class="section about">
        <div>
          <p class="eyebrow">О магазине</p>
          <h1>ForYou — женская одежда в Омске</h1>
          <p class="lead">Одежда в размерах 48–62. Основные новости и общение — в Instagram и Telegram.</p>
          <dl class="facts">
            <dt>Адрес</dt><dd><address>${STORE.address}</address></dd>
            <dt>Размеры</dt><dd>48–62</dd>
            <dt>Доставка</dt><dd>${STORE.delivery}</dd>
          </dl>
          <div class="actions">
            <a class="button" href="${STORE.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a class="button button--outline" href="${STORE.telegram}" target="_blank" rel="noopener noreferrer">Telegram</a>
          </div>
        </div>
        <img src="${asset("images/hero.svg")}" alt="" width="1000" height="1200" loading="lazy" />
      </section>`,
  };
}
