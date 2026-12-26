import { STORE } from "../config.js";

export function renderFooter(root) {
  root.innerHTML = `
    <footer class="site-footer">
      <div class="site-footer__brand"><span class="wordmark">ForYou</span><p>Женская одежда в размерах 48–62.</p></div>
      <nav aria-label="Навигация в подвале"><h2>Разделы</h2><a href="#/">Главная</a><a href="#/catalog">Каталог</a><a href="#/about">О магазине</a></nav>
      <div><h2>Мы в сети</h2><a href="${STORE.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a><a href="${STORE.telegram}" target="_blank" rel="noopener noreferrer">Telegram</a></div>
      <div><h2>Магазин</h2><p>${STORE.address}</p><p>${STORE.delivery}</p></div>
      <p class="site-footer__note">Демонстрационная версия. Товары, цены, наличие и иллюстрации приведены для примера.</p>
    </footer>`;
}
