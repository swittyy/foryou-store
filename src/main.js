import "./style.css";

document.querySelector("#app").innerHTML = `
  <header class="site-header">
    <a class="brand" href="/" aria-label="ForYou — главная">ForYou</a>
    <nav class="header-nav" aria-label="Основная навигация">
      <a href="#catalog">Каталог</a>
      <a href="#about">О магазине</a>
      <a href="https://www.instagram.com/foryou.omsk/" target="_blank" rel="noreferrer">Instagram</a>
      <a href="https://t.me/foryousize" target="_blank" rel="noreferrer">Telegram</a>
    </nav>
    <button class="cart-button" type="button" aria-label="Корзина">
      Корзина <span class="cart-count">0</span>
    </button>
  </header>

  <main>
    <section class="hero">
      <p class="eyebrow">ЖЕНСКАЯ ОДЕЖДА · ОМСК</p>
      <h1>Стиль, который<br /><em>выбираешь ты.</em></h1>
      <p class="hero-copy">
        ForYou — одежда для твоего настроения, ритма и индивидуальности.
      </p>
      <a class="primary-link" href="#catalog">Смотреть каталог <span aria-hidden="true">↗</span></a>
      <div class="hero-note">Размеры 48–62</div>
    </section>

    <section class="catalog-section" id="catalog">
      <div>
        <p class="eyebrow">ВЫБИРАЙ СВОЁ</p>
        <h2>Каталог скоро откроется</h2>
      </div>
      <p class="section-copy">
        Сейчас готовим витрину ForYou. Скоро здесь появятся реальные товары,
        фотографии, размеры и цены магазина.
      </p>
    </section>

    <section class="about-section" id="about">
      <p class="eyebrow">FOR YOU, WITH LOVE</p>
      <h2>Твой стиль.<br />Твой выбор.</h2>
      <p>Женская одежда в Омске. Дианова, 15а.</p>
      <div class="social-links">
        <a href="https://www.instagram.com/foryou.omsk/" target="_blank" rel="noreferrer">Instagram ↗</a>
        <a href="https://t.me/foryousize" target="_blank" rel="noreferrer">Telegram ↗</a>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <span>ForYou</span>
    <span>Омск · Дианова, 15а</span>
  </footer>
`;
