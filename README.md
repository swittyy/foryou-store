# ForYou Store

Frontend prototype for ForYou, a women's clothing store in Omsk.

## Stack

- Vite
- Vanilla JavaScript
- CSS
- GitHub Actions for CI

## Development

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The build output is generated in `dist/`.

## Project status

This is a frontend-only demo. Product data, checkout behavior, payment,
inventory, and backend integrations will be designed after the store approves
the demo and confirms its actual sales process.

## Store links

- Instagram: https://www.instagram.com/foryou.omsk/
- Telegram: https://t.me/foryousize

## CI

GitHub Actions installs dependencies and builds the frontend on pushes to
`main` and pull requests targeting `main`.

Vercel is intentionally not configured until the store approves the project.
