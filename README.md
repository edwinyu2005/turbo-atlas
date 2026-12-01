# Turbo Atlas — World Cars, Trucks & Mechanics Explorer

An interactive web application exploring **143 global car and truck brands** (including **29 retired Time Capsule legends**), **9 playable 60fps mechanics simulators**, real Wikimedia vehicle photography, curated action videos, a **Garage & World Passport**, and the **Stat Showdown** card battle game.

## Features
- **Zoomable Vector World Map:** Built with `world-atlas`, `topojson-client`, and `d3-geo` featuring 1×–6× zoom, drag-to-pan, and region presets.
- **12 Deep 7-Pit-Stop Brand Sessions:** Ferrari, Toyota, Mercedes-Benz, Porsche, Lamborghini, Jeep, BYD, Hongqi (Red Flag), Tata Motors, Scania, Volvo, and Pontiac *(1926–2010)*.
- **131 Quick-Peek Encyclopedia Brands:** Covering North America, Europe, China, India, Japan, South Korea, Oceania, and MENA — each with verified Wikipedia links.
- **9 Interactive Mechanics Labs:** 4-Stroke Engine, Diesel vs. Gas, Turbo Boost, 4x4 & Diff Lock, Aero Wind Tunnel, Air Brakes & Jake Brake, Gear Ratios, Hybrid (HEV) Power-Split, and Electric Motor (EV) & Regen Braking.

## Local Development
```bash
npm install
npm run dev
```

## Testing & Link Proofreading
```bash
npm test
npm run build
node scripts/verify-all-links.mjs
```

## Deploying to GitHub Pages
This repository includes `.github/workflows/deploy.yml` and `base: './'` in `vite.config.ts`:
1. Push `main` to a GitHub repository.
2. In your GitHub repo, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Your live site will deploy automatically to `https://<YOUR_USERNAME>.github.io/<REPO_NAME>/`.
