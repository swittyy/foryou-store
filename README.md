# ForYou Store

Frontend demo for ForYou, a women's clothing store in Omsk (sizes 48–62).

## Stack

Vite, vanilla JavaScript, CSS. No runtime dependencies.

## Development

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

```bash
npm run build     # output in dist/
npm run preview
```

## Structure

```
src/
  main.js        boot
  router.js      hash routes (#/, #/catalog, #/product/:id, #/about, #/checkout)
  config.js      store facts (address, links, delivery, sizes)
  data/          DEMO products and categories
  state/         cart and favorites (localStorage)
  components/    header, footer, cards, cart drawer, search
  pages/         one module per route
  styles/        tokens and base, layout, components, pages
  utils/
public/
  images/        original demo illustrations
  fonts/         subsets of Lora and Inter (SIL OFL 1.1)
```

## Demo content

Products, prices, stock and descriptions in `src/data/products.js` are invented
for demonstration and are labelled as such in the interface. The illustrations
are placeholders: replace them with the store's own photographs (3:4 ratio,
hero 5:6) and update the paths in `products.js` and `pages/home.js`.

Checkout sends nothing, takes no payment and asks for no personal data. It only
copies the cart contents to the clipboard.

## Not yet confirmed by the store

Real catalogue, prices, stock, delivery cost and timing, payment, returns.

## Store links

- Instagram: https://www.instagram.com/foryou.omsk/
- Telegram: https://t.me/foryousize

## CI

GitHub Actions installs dependencies and builds on pushes to `main` and pull
requests targeting `main`. Vercel is intentionally not configured.
