import { STORE } from "../config.js";
import { cart } from "../state/cart.js";
import { formatPrice } from "../utils/format.js";
import { toast } from "../utils/toast.js";

const REGIONS = ["Омск", "Россия", "Страны СНГ"];

const summary = (region) =>
  [
    "ДЕМО-ЗАКАЗ ForYou (не является настоящим заказом)",
    ...cart.lines().map((l) => `${l.product.name}, размер ${l.size}, ${l.qty} шт. — ${formatPrice(l.product.price * l.qty)}`),
    `Сумма (демо-цены): ${formatPrice(cart.subtotal())}`,
    `Доставка: ${region}`,
  ].join("\n");

export function checkoutPage() {
  return {
    title: "Оформление — ForYou",
    nav: "catalog",
    html: `<section class="section checkout"></section>`,
    mount(root) {
      const section = root.querySelector(".checkout");
      let region = REGIONS[0];

      const render = () => {
        const lines = cart.lines();
        section.innerHTML = !lines.length
          ? `<h1>Оформление</h1><div class="empty"><p class="empty__title">Корзина пока пуста</p><a class="button" href="#/catalog">Смотреть каталог</a></div>`
          : `<p class="eyebrow">Демонстрация</p>
             <h1>Оформление</h1>
             <p class="notice">Заказ никуда не отправляется, оплата не принимается, личные данные не запрашиваются.</p>
             <div class="checkout__layout">
               <form novalidate>
                 <fieldset class="regions"><legend>Куда доставить</legend>
                   ${REGIONS.map((r) => `<label class="check"><input type="radio" name="region" value="${r}" ${r === region ? "checked" : ""} /> ${r}</label>`).join("")}
                 </fieldset>
                 <p class="hint">Сроки, стоимость и способы оплаты магазин ещё не подтвердил.</p>
                 <div class="actions">
                   <button class="button" type="submit">Скопировать состав заказа</button>
                   <a class="button button--outline" href="${STORE.telegram}" target="_blank" rel="noopener noreferrer">Открыть Telegram</a>
                 </div>
                 <label class="field copy-fallback" hidden>Скопируйте вручную<textarea readonly rows="7"></textarea></label>
               </form>
               <aside aria-label="Ваш заказ">
                 <h2 class="small-title">Ваш заказ</h2>
                 <ul class="order">${lines.map((l) => `<li><span>${l.product.name}<small>Размер ${l.size} · ${l.qty} шт.</small></span><span>${formatPrice(l.product.price * l.qty)}</span></li>`).join("")}</ul>
                 <p class="total"><span>Сумма, демо</span><strong>${formatPrice(cart.subtotal())}</strong></p>
               </aside>
             </div>`;
      };

      section.addEventListener("change", ({ target }) => {
        if (target.name === "region") region = target.value;
      });
      section.addEventListener("submit", async (event) => {
        event.preventDefault();
        const text = summary(region);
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
