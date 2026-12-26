import { cart } from "../state/cart.js";
import { favorites } from "../state/favorites.js";
import { findProduct, orderSizes, sizeLabel, sizesText } from "../data/products.js";
import { formatPrice } from "../utils/format.js";
import { toast } from "../utils/toast.js";
import { icons } from "./icons.js";

export const priceMarkup = (value) =>
  `<span class="price">${formatPrice(value)}</span>`;

export const favoriteButton = (product) =>
  `<button class="icon-button favorite" type="button" data-favorite="${product.id}" aria-pressed="${favorites.has(product.id)}" aria-label="В избранное: ${product.name}">${icons.heart}</button>`;

export function productCard(product) {
  const { id, name } = product;
  return `
    <article class="card">
      <div class="card__media">
        <a href="#/product/${id}" tabindex="-1" aria-hidden="true">
          <img src="${product.images[0]}" alt="" width="600" height="800" loading="lazy" decoding="async" />
        </a>
        ${favoriteButton(product)}
      </div>
      <h3 class="card__title"><a href="#/product/${id}">${name}</a></h3>
      ${priceMarkup(product.price)}
      <p class="card__sizes">${sizesText(product)}</p>
      ${product.sizes.length
        ? `<button class="text-button" type="button" data-quick="${id}" aria-expanded="false" aria-controls="quick-${id}">В корзину</button>
      <div class="quick" id="quick-${id}" hidden>
        <p>Выберите размер</p>
        <div class="quick__sizes">${orderSizes(product).map((size) => `<button type="button" data-add="${id}" data-size="${size}" aria-label="Добавить размер ${size}">${size}</button>`).join("")}</div>
      </div>`
        : `<button class="text-button" type="button" data-add="${id}" data-size="0">В корзину</button>`}
    </article>`;
}

// One delegated listener covers every card and favorite button.
export function initProductActions() {
  document.addEventListener("click", (event) => {
    const favorite = event.target.closest("[data-favorite]");
    if (favorite) {
      const added = favorites.toggle(favorite.dataset.favorite);
      favorite.setAttribute("aria-pressed", added);
      toast(added ? "Добавлено в избранное" : "Удалено из избранного");
      document.dispatchEvent(new CustomEvent("favorites:change"));
      return;
    }

    const quick = event.target.closest("[data-quick]");
    if (quick) {
      const panel = quick.nextElementSibling;
      panel.hidden = !panel.hidden;
      quick.setAttribute("aria-expanded", !panel.hidden);
      return;
    }

    const add = event.target.closest("[data-add]");
    if (add) {
      const size = Number(add.dataset.size);
      cart.add(add.dataset.add, size);
      toast(`${findProduct(add.dataset.add).name}, ${sizeLabel(size).toLowerCase()} — в корзине`);
      const panel = add.closest(".quick");
      if (!panel) return;
      panel.hidden = true;
      panel.previousElementSibling.setAttribute("aria-expanded", "false");
      panel.previousElementSibling.focus();
    }
  });
}
