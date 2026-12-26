import { PRODUCTS, findProduct } from "../data/products.js";
import { SIZES, STORE } from "../config.js";
import { cart, MAX_QTY } from "../state/cart.js";
import { favoriteButton, priceMarkup, productCard } from "../components/productCard.js";
import { openCart } from "../components/cartDrawer.js";
import { toast } from "../utils/toast.js";
import { notFoundPage } from "./notFound.js";

const VIEWS = ["общий вид", "на фоне арки", "деталь"];

export function productPage(id) {
  const product = findProduct(id);
  if (!product) return notFoundPage();
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== id).slice(0, 4);

  return {
    title: `${product.name} — ForYou`,
    nav: "catalog",
    html: `
      <section class="section">
        <a class="text-button back" href="#/catalog">Назад в каталог</a>
        <div class="product">
          <div class="gallery">
            <img class="gallery__main" src="${product.images[0]}" alt="${product.name}: ${VIEWS[0]} (демонстрационная иллюстрация)" width="600" height="800" />
            <div class="gallery__thumbs" role="group" aria-label="Изображения товара">
              ${product.images.map((src, i) => `<button type="button" data-image="${i}" aria-pressed="${i === 0}" aria-label="Показать: ${VIEWS[i]}"><img src="${src}" alt="" width="600" height="800" /></button>`).join("")}
            </div>
          </div>
          <div class="product__info">
            <p class="eyebrow">Демонстрационная модель</p>
            <div class="product__title"><h1>${product.name}</h1>${favoriteButton(product)}</div>
            ${priceMarkup(product.price)}
            <p class="product__color">Цвет: ${product.color}</p>
            <form novalidate>
              <fieldset class="sizes" aria-describedby="size-error">
                <legend>Размер</legend>
                ${SIZES.map((size) => {
                  const off = !product.sizes.includes(size);
                  return `<label><input type="radio" name="size" value="${size}" ${off ? "disabled" : ""} /><span>${size}${off ? '<span class="visually-hidden"> — нет в наличии</span>' : ""}</span></label>`;
                }).join("")}
              </fieldset>
              <p class="error" id="size-error" role="alert"></p>
              <div class="buy">
                <div class="stepper" role="group" aria-label="Количество">
                  <button type="button" data-step="-1" aria-label="Уменьшить количество">−</button>
                  <output name="qty">1</output>
                  <button type="button" data-step="1" aria-label="Увеличить количество">+</button>
                </div>
                <button class="button" type="submit">В корзину</button>
              </div>
            </form>
            <h2 class="small-title">Описание</h2>
            <p>${product.description}</p>
            <p class="hint">Описание и наличие приведены для примера. Состав, уход и мерки добавит магазин.</p>
            <h2 class="small-title">Доставка</h2>
            <p>${STORE.delivery}</p>
          </div>
        </div>
      </section>
      ${related.length ? `<section class="section" aria-labelledby="related"><div class="section__head"><h2 id="related">Ещё в этой категории</h2></div><div class="grid">${related.map(productCard).join("")}</div></section>` : ""}`,

    mount(root) {
      const form = root.querySelector("form");
      const main = root.querySelector(".gallery__main");
      const error = root.querySelector("#size-error");
      const output = form.querySelector("output");
      let qty = 1;

      root.querySelector(".gallery__thumbs").addEventListener("click", (event) => {
        const button = event.target.closest("[data-image]");
        if (!button) return;
        const index = Number(button.dataset.image);
        main.src = product.images[index];
        main.alt = `${product.name}: ${VIEWS[index]} (демонстрационная иллюстрация)`;
        root.querySelectorAll("[data-image]").forEach((b) => b.setAttribute("aria-pressed", b === button));
      });

      form.addEventListener("click", (event) => {
        const step = event.target.closest("[data-step]");
        if (!step) return;
        qty = Math.min(MAX_QTY, Math.max(1, qty + Number(step.dataset.step)));
        output.textContent = qty;
      });
      form.addEventListener("change", () => (error.textContent = ""));
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const size = Number(new FormData(form).get("size"));
        if (!size) {
          error.textContent = "Выберите размер, чтобы добавить вещь в корзину.";
          form.querySelector("input:enabled").focus();
          return;
        }
        cart.add(product.id, size, qty);
        toast("Добавлено в корзину");
        openCart();
      });
    },
  };
}
