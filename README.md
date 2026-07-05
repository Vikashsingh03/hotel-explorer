# Wayfarer — Hotel Explorer

A React + Vite web app for searching and browsing hotels, built on top of the
[Demo Hotels API](https://demohotelsapi.pythonanywhere.com/).

## Features

- 🔎 **Search** hotels by name or city
- 🧭 **Filter** by location, max price, and minimum rating
- ↕️ **Sort** by price or rating (asc/desc) or name
- 📄 **Pagination** (12 hotels per page)
- 🖼️ **Hotel detail view** with photo gallery and description
- ⭐ **Favorites / Saved list**, persisted in the browser (localStorage)
- 📱 Fully responsive, accessible (keyboard + screen-reader friendly)

## Tech stack

- React 18
- Vite
- Plain CSS (no framework) — design tokens in `src/index.css`
- Demo Hotels API (`https://demohotelsapi.pythonanywhere.com/hotels/`)

## Folder structure

```
hotel-explorer/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # App shell: state, filtering, sorting, pagination
    ├── index.css             # Design system + all styles
    ├── api/
    │   └── hotelApi.js       # Fetch wrapper for the Hotels API
    ├── hooks/
    │   ├── useHotels.js      # Data fetching + loading/error state
    │   └── useFavorites.js   # Favorites state, synced to localStorage
    ├── utils/
    │   └── format.js         # Price formatting, rating labels
    └── components/
        ├── Header.jsx
        ├── Hero.jsx
        ├── Toolbar.jsx       # Search + filters + sort
        ├── HotelGrid.jsx
        ├── HotelCard.jsx
        ├── HotelModal.jsx    # Hotel detail popup with gallery
        ├── Pagination.jsx
        ├── Loader.jsx
        └── EmptyState.jsx
```

## Getting started (local development)

You need [Node.js](https://nodejs.org/) (v18 or newer) installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the URL shown in the terminal (usually http://localhost:5173)
```

To build a production version:

```bash
npm run build
npm run preview
```

## How the API is used

The API returns the full list of hotels in a single request
(`GET /hotels/`), so this app fetches once on load and then does
searching, filtering, sorting, and pagination on the client side —
this keeps the UI instant with no extra network calls.

## Pushing to GitHub

If you haven't already created a repo on GitHub, create one first (via
github.com → **New repository**), then from inside this project folder:

```bash
git init
git add .
git commit -m "Hotel Explorer: React + Vite app using Demo Hotels API"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

Replace `<YOUR_GITHUB_REPO_URL>` with your repository's URL, e.g.
`https://github.com/your-username/hotel-explorer.git`.

## Notes

- `node_modules` and `dist` are excluded via `.gitignore` — do not commit them.
- Favorites are stored per-browser (localStorage), so they won't sync across
  devices — this is expected for a client-only demo project.
