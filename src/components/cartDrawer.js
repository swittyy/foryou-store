import { cart, MAX_QTY } from "../state/cart.js";
import { createDialog } from "../utils/dialog.js";
import { formatPrice } from "../utils/format.js";
import { icons } from "./icons.js";

let dialog;

const lineMarkup = ({ id, size, qty, product }) => `
  <li class="line" data-id="${id}" data-size="${size}">
    <a href="#/product/${id}" tabindex="-1" aria-hidden="true"><img src="${product.images[0]}" alt="" width="600" height="800" /></a>
    <div>
      <a class="line__title" href="#/product/${id}">${product.name}</a>
      <p>Размер ${size}</p>
      <p>${formatPrice(product.price * qty)} <span class="price__demo">демо</span></p>
      <div class="stepper">
        <button type="button" data-step="-1" aria-label="Уменьшить количество: ${product.name}" ${qty <= 1 ? "disabled" : ""}>−</button>
        <span aria-live="polite">${qty}</span>
        <button type="button" data-step="1" aria-label="Увеличить количество: ${product.name}" ${qty >= MAX_QTY ? "disabled" : ""}>+</button>
      </div>
      <button class="text-button" type="button" data-remove aria-label="Удалить: ${product.name}, размер ${size}">Удалить</button>
    </div>
  </li>`;

function render() {
  const lines = cart.lines();
  dialog.innerHTML = `
    <div class="drawer__head"><h2>Корзина</h2><button class="icon-button" type="button" data-close aria-label="Закрыть корзину">${icons.close}</button></div>
    ${
      lines.length
        ? `<ul class="lines">${lines.map(lineMarkup).join("")}</ul>
           <div class="drawer__foot">
             <p class="total"><span>Сумма</span><strong>${formatPrice(cart.subtotal())}</strong></p>
             <p class="hint">Демонстрационные цены. Стоимость доставки не рассчитывается.</p>
             <a class="button button--wide" href="#/checkout">Перейти к оформлению</a>
           </div>`
        : `<div class="empty"><p class="empty__title">Корзина пока пуста</p><p>Выберите вещи, которые вам нравятся.</p><a class="button" href="#/catalog">Смотреть каталог</a></div>`
    }`;
}

export function initCart() {
  dialog = createDialog("drawer drawer--right", "Корзина");
  dialog.addEventListener("click", (event) => {
    const line = event.target.closest(".line");
    if (!line) return;
    const { id } = line.dataset;
    const size = Number(line.dataset.size);
    const step = event.target.closest("[data-step]");

    if (step) {
      const current = cart.lines().find((item) => item.id === id && item.size === size);
      cart.setQty(id, size, current.qty + Number(step.dataset.step));
      // Re-rendering replaces the buttons, so put keyboard focus back.
      const fresh = dialog.querySelector(`[data-id="${id}"][data-size="${size}"]`);
      (fresh.querySelector(`[data-step="${step.dataset.step}"]:enabled`) ?? fresh.querySelector("[data-step]:enabled")).focus();
    } else if (event.target.closest("[data-remove]")) {
      cart.remove(id, size);
      dialog.querySelector("[data-close]").focus();
    }
  });
  cart.subscribe(render);
  render();
}

export const openCart = () => dialog.showModal();
