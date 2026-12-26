import { findProduct, orderSizes } from "../data/products.js";
import { load, save } from "../utils/storage.js";

const KEY = "foryou.cart.v1";
export const MAX_QTY = 10;

const clamp = (qty) => Math.min(MAX_QTY, Math.max(1, Math.trunc(qty) || 1));

// Drop anything stale or tampered with before trusting stored data.
const sanitize = (raw) =>
  (Array.isArray(raw) ? raw : [])
    .filter((line) => findProduct(line?.id) && orderSizes(findProduct(line.id)).includes(line.size))
    .map(({ id, size, qty }) => ({ id, size, qty: clamp(qty) }));

let lines = sanitize(load(KEY, []));
const listeners = new Set();

function commit(next) {
  lines = next;
  save(KEY, lines);
  listeners.forEach((listener) => listener());
}

const same = (line, id, size) => line.id === id && line.size === size;

export const cart = {
  lines: () => lines.map((line) => ({ ...line, product: findProduct(line.id) })),
  count: () => lines.reduce((sum, line) => sum + line.qty, 0),
  subtotal: () => lines.reduce((sum, line) => sum + findProduct(line.id).price * line.qty, 0),
  add(id, size, qty = 1) {
    const existing = lines.find((line) => same(line, id, size));
    commit(
      existing
        ? lines.map((line) => (line === existing ? { ...line, qty: clamp(line.qty + qty) } : line))
        : [...lines, { id, size, qty: clamp(qty) }],
    );
  },
  setQty(id, size, qty) {
    commit(lines.map((line) => (same(line, id, size) ? { ...line, qty: clamp(qty) } : line)));
  },
  remove(id, size) {
    commit(lines.filter((line) => !same(line, id, size)));
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

window.addEventListener("storage", (event) => {
  if (event.key !== KEY) return;
  lines = sanitize(load(KEY, []));
  listeners.forEach((listener) => listener());
});
