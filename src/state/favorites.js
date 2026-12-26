import { load, save } from "../utils/storage.js";

const KEY = "foryou.favorites.v1";
const stored = load(KEY, []);
const ids = new Set(Array.isArray(stored) ? stored : []);

export const favorites = {
  has: (id) => ids.has(id),
  toggle(id) {
    if (!ids.delete(id)) ids.add(id);
    save(KEY, [...ids]);
    return ids.has(id);
  },
};
