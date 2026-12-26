import { setActiveNav } from "./components/header.js";
import { homePage } from "./pages/home.js";
import { catalogPage } from "./pages/catalog.js";
import { productPage } from "./pages/product.js";
import { aboutPage } from "./pages/about.js";
import { checkoutPage } from "./pages/checkout.js";
import { notFoundPage } from "./pages/notFound.js";

const ROUTES = { "": homePage, catalog: catalogPage, product: productPage, about: aboutPage, checkout: checkoutPage };
let cleanup;

function render(isNavigation) {
  const [path, query = ""] = location.hash.replace(/^#\/?/, "").split("?");
  const [name, param] = path.split("/");
  const page = (Object.hasOwn(ROUTES, name) ? ROUTES[name] : notFoundPage)(param, new URLSearchParams(query));

  cleanup?.();
  // A fresh container per route drops the previous page's listeners.
  const view = document.createElement("div");
  view.innerHTML = page.html;
  const main = document.querySelector("#content");
  main.replaceChildren(view);
  cleanup = page.mount?.(view);

  document.title = page.title;
  setActiveNav(page.nav);
  document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
  if (isNavigation) {
    window.scrollTo({ top: 0, behavior: "instant" });
    main.focus({ preventScroll: true });
  }
}

export function startRouter() {
  window.addEventListener("hashchange", () => render(true));
  render(false);
}
