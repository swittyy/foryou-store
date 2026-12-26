import "./style.css";
import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { initCart } from "./components/cartDrawer.js";
import { initSearch } from "./components/searchDialog.js";
import { initProductActions } from "./components/productCard.js";
import { startRouter } from "./router.js";

// The hash is used for routing, so the skip link moves focus itself.
document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("#content").focus();
});

initCart();
initSearch();
initProductActions();
renderHeader(document.querySelector("#header"));
renderFooter(document.querySelector("#footer"));
startRouter();
