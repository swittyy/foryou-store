// DEMONSTRATION DATA ONLY — not the real ForYou assortment, prices or stock.
// Replace this file (and public/images) once the store provides real products.
import { asset } from "../utils/asset.js";
import { SIZES } from "../config.js";

export const CATEGORIES = [
  { id: "new", name: "Новинки", note: "Свежие образы", cover: "p01" },
  { id: "dresses", name: "Платья", note: "На каждый повод", cover: "p03" },
  { id: "casual", name: "Повседневная одежда", note: "Для вашего ритма", cover: "p05" },
  { id: "outerwear", name: "Верхняя одежда", note: "Когда за окном прохладно", cover: "p08" },
  { id: "sets", name: "Комплекты", note: "Готовые сочетания", cover: "p11" },
];

const item = (id, name, category, price, color, unavailable, isNew, about) => ({
  id,
  name,
  category,
  price,
  color,
  isNew,
  sizes: SIZES.filter((size) => !unavailable.includes(size)),
  images: [1, 2, 3].map((n) => asset(`images/${id}-${n}.svg`)),
  description: about,
});

export const PRODUCTS = [
  item("p01", "Платье с запахом", "dresses", 4900, "Терракотовый", [62], true, "Приталенный силуэт с поясом и расклешённой юбкой."),
  item("p02", "Платье-рубашка", "dresses", 4500, "Песочный", [48], false, "Прямой крой, отложной воротник, пуговицы по всей длине и пояс."),
  item("p03", "Платье миди", "dresses", 5200, "Эспрессо", [60, 62], true, "Лаконичное платье с V-образным вырезом и длинным рукавом."),
  item("p04", "Блуза свободная", "casual", 2900, "Молочный", [], true, "Мягкая линия плеча и объёмный рукав на манжете."),
  item("p05", "Кардиган на пуговицах", "casual", 3600, "Карамельный", [50], false, "Удлинённый кардиган с карманами и резинкой по низу."),
  item("p06", "Брюки прямые", "casual", 3200, "Тёмный шоколад", [], false, "Прямые брюки со стрелками и широким поясом."),
  item("p07", "Юбка расклешённая", "casual", 2700, "Оливковый беж", [58], false, "Длина миди и мягкие вертикальные складки."),
  item("p08", "Пальто с поясом", "outerwear", 11900, "Кэмел", [48, 62], true, "Длинное пальто с широкими лацканами и поясом."),
  item("p09", "Куртка стёганая", "outerwear", 8900, "Серо-бежевый", [52], false, "Стёганая куртка с высоким воротником и молнией."),
  item("p10", "Жакет классический", "outerwear", 5900, "Каштановый", [62], false, "Однобортный жакет с карманами."),
  item("p11", "Костюм с брюками", "sets", 8400, "Тауп", [60], true, "Жакет и прямые брюки в одном оттенке."),
  item("p12", "Комплект с юбкой", "sets", 6700, "Пудровый беж", [48], false, "Свободный верх и юбка миди."),
  item("p13", "Комплект с кардиганом", "sets", 7100, "Графитовый беж", [], false, "Кардиган и брюки для спокойного повседневного образа."),
  item("p14", "Блуза с манжетами", "casual", 3100, "Розовое дерево", [54, 56], false, "Круглый вырез и свободный рукав."),
];

export const findProduct = (id) => PRODUCTS.find((product) => product.id === id);
