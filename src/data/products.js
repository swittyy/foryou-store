// Names, prices and sizes come from the store. An empty size list means the
// store has not given sizes yet. Images are placeholder illustrations.
import { asset } from "../utils/asset.js";

export const CATEGORIES = [
  { id: "sweaters", name: "Кофты", cover: "k01", keywords: "кофта свитер джемпер" },
  { id: "tshirts", name: "Футболки", cover: "t02", keywords: "футболка майка" },
  { id: "vests", name: "Безрукавки", cover: "v01", keywords: "безрукавка жилет жилетка" },
  { id: "coats", name: "Пальто", cover: "c02", keywords: "пальто верхняя одежда" },
];

const item = (id, name, category, price, sizes = [], color = "") => ({
  id,
  name,
  category,
  price,
  sizes,
  color,
  images: [1, 2, 3].map((n) => asset(`images/${id}-${n}.svg`)),
});

const VEST_SIZES = [46, 48, 50, 52, 54, 56, 58];

export const PRODUCTS = [
  item("k01", "Кофта, модель 1", "sweaters", 900, [52, 54]),
  item("k02", "Кофта, модель 2", "sweaters", 1150),
  item("t01", "Футболка, модель 1", "tshirts", 650),
  item("t02", "Футболка, модель 2", "tshirts", 650),
  item("t03", "Футболка, модель 3", "tshirts", 650),
  item("v01", "Безрукавка, модель 1", "vests", 900, VEST_SIZES),
  item("v02", "Безрукавка, модель 2", "vests", 900, VEST_SIZES),
  item("v03", "Безрукавка, модель 3", "vests", 900, VEST_SIZES),
  item("c01", "Пальто чёрное", "coats", 2500, [60], "Чёрный"),
  item("c02", "Пальто коричневое", "coats", 2500, [58], "Коричневый"),
];

export const findProduct = (id) => PRODUCTS.find((product) => product.id === id);
export const findCategory = (id) => CATEGORIES.find((category) => category.id === id);

// Size 0 stands for "to be confirmed with the store".
export const orderSizes = (product) => (product.sizes.length ? product.sizes : [0]);
export const sizeLabel = (size) => (size ? `Размер ${size}` : "Размер уточняется");
export const sizesText = ({ sizes }) =>
  sizes.length ? `Размеры: ${sizes.join(" · ")}` : "Размер уточняйте в магазине";
