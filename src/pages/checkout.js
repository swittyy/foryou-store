import { STORE } from "../config.js";
import { sizeLabel } from "../data/products.js";
import { cart } from "../state/cart.js";
import { formatPrice } from "../utils/format.js";
import { toast } from "../utils/toast.js";

const summary = () =>
  [
    "ДЕМО-ЗАКАЗ ForYou (не является настоящим заказом)",
    ...cart.lines().map((l) => `${l.product.name}, ${sizeLabel(l.size).toLowerCase()}, ${l.qty} шт. — ${formatPrice(l.product.price * l.qty)}`),
    `Сумма: ${formatPrice(cart.subtotal())}`,
  ].join("\n");

export function checkoutPage() {
  return {
    title: "Оформление — ForYou",
    nav: "catalog",
    html: `<section class="section checkout"></section>`,
    mount(root) {
      const section = root.querySelector(".checkout");

      const render = () => {
        const lines = cart.lines();
        section.innerHTML = !lines.length
          ? `<h1>Оформление</h1><div class="empty"><p class="empty__title">Корзина пока пуста</p><a class="button" href="#/catalog">Смотреть каталог</a></div>`
          : `<p class="eyebrow">Демонстрация</p>
             <h1>Оформление</h1>
             <p class="notice">Заказ никуда не отправляется, оплата не принимается, личные данные не запрашиваются.</p>
             <div class="checkout__layout">
               <form novalidate>
                 <p class="hint">Способы оплаты магазин ещё не подтвердил.</p>
                 <div class="actions">
                   <button class="button" type="submit">Скопировать состав заказа</button>
                   <a class="button button--outline" href="${STORE.telegram}" target="_blank" rel="noopener noreferrer">Открыть Telegram</a>
                 </div>
                 <label class="field copy-fallback" hidden>Скопируйте вручную<textarea readonly rows="7"></textarea></label>
               </form>
               <aside aria-label="Ваш заказ">
                 <h2 class="small-title">Ваш заказ</h2>
                 <ul class="order">${lines.map((l) => `<li><span>${l.product.name}<small>${sizeLabel(l.size)} · ${l.qty} шт.</small></span><span>${formatPrice(l.product.price * l.qty)}</span></li>`).join("")}</ul>
                 <p class="total"><span>Сумма</span><strong>${formatPrice(cart.subtotal())}</strong></p>
               </aside>
             </div>`;
      };

      section.addEventListener("submit", async (event) => {
        event.preventDefault();
        const text = summary();
        try {
          await navigator.clipboard.writeText(text);
          toast("Состав заказа скопирован");
        } catch {
          const fallback = section.querySelector(".copy-fallback");
          fallback.hidden = false;
          fallback.querySelector("textarea").value = text;
          fallback.querySelector("textarea").select();
        }
      });

      render();
      return cart.subscribe(render);
    },
  };
}
