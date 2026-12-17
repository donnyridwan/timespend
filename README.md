# Time $pent

Hero landing page for the Time $pent streetwear store, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com) v4 from the Figma design.

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview
```

## Structure

- `src/pages/index.astro` – page composition
- `src/components/` – Navigation, Hero, InfoRow, CampaignTile, ProductCard, Tag
- `src/data/products.ts` – featured product data
- `src/styles/global.css` – Tailwind import + design tokens (`ink`, `pink`, display/serif/sans fonts)
