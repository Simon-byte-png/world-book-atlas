# World Book Atlas · 环球书榜

English | [简体中文](./README_CN.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![React](https://img.shields.io/badge/React-18-61dafb.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646cff.svg)](https://vitejs.dev/)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-black.svg)](https://simon-byte-png.github.io/world-book-atlas/)

Browse classic books by spinning a 3D orthographic globe and an epic timeline: click a country to center it and open its reading list, each title with a real Open Library cover when available.

Live demo: https://simon-byte-png.github.io/world-book-atlas/

![World Book Atlas Preview](./docs/assets/preview-globe.png)

## Quickstart

```bash
npm install          # or: npm ci
npm run dev          # http://localhost:5173
npm run build        # output to dist/
npm run preview      # Vite preview of the build
npm run serve        # serve dist/ via server.js (static preview)
```

Static frontend only — book data is bundled; no API keys required for browsing.

## Features

- **EN / 中文 UI** — top-bar language toggle; remembers `localStorage`, defaults from `navigator.language`
- Draggable / scroll-zoom globe with heat coloring by book count; click to rotate and open a country’s list
- Timeline from Homeric epics (~800 BCE) to contemporary Nobel titles (classical / early modern / modern / contemporary segments)
- Global ranking of 154 titles; search by Chinese / English / original title, author (CN/EN), or country
- Cover wall from Open Library with genre-based design fallbacks
- Scores, Douban snapshot scores, and Nobel year markers where recorded

In English mode, titles use `en` / `enAuthor` / English country names. Chinese blurbs are not machine-translated — the UI shows structured metadata (`Original · Year · Country · Genre`) instead.

## Data

- Books: `src/data/books.js` (48 countries / 154 titles)
- Covers: `public/covers/{slug}.jpg`, manifest `src/data/covers-manifest.json`
- Map: `world-atlas` topojson; country names align with the `country` field
- UI copy: lightweight `src/i18n.js` (no i18n framework)

Douban scores are curated snapshots (no public Douban API). Covers match on English title + author and may be a different edition.

Optional cover refresh (covers already committed):

```bash
node scripts/fetch-covers.mjs
```

## CI

Push / PR runs `.github/workflows/ci.yml`: `npm ci && npm run build`.

## Layout

```text
src/App.jsx
src/i18n.js
src/components/WorldMap.jsx
src/components/BookCover.jsx
src/data/books.js
src/data/covers-manifest.json
public/covers/
scripts/fetch-covers.mjs
server.js          # optional static server for dist/ (`npm run serve`)
.github/workflows/ci.yml
```

## License

Code: MIT ([LICENSE](./LICENSE)). Bibliographic metadata and cover images remain with their respective publishers/authors; this project is for display and discovery only.
