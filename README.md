# 🌞 Daily Motivation Dashboard

A clean, minimal, and responsive **quote companion app** built with **React + Vite**. Fetch random inspirational quotes, like your favorites, search through them, and keep them saved — all in a warm, amber-toned UI.

---

## ✨ Features

- 🔀 **Random Quote Generator** — Fetches a fresh motivational quote from a live API on load and on demand.
- ❤️ **Like / Unlike Quotes** — Save quotes you love with a single click.
- 💾 **Persistent Storage** — Liked quotes are saved to `localStorage`, so they survive page refreshes.
- 🔍 **Search Liked Quotes** — Filter your saved collection by quote text or author name.
- 📊 **Live Stats Counter** — Always shows how many quotes you've liked at a glance.
- ⏳ **Loading Spinner** — A smooth CSS-only spinner displays while a new quote is being fetched.
- 🗑️ **Remove Individual Quotes** — Remove any saved quote from your liked list with the ✕ button.
- 📱 **Fully Responsive** — Works great on mobile, tablet, and desktop screens.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI component library |
| [Vite 8](https://vitejs.dev/) | Lightning-fast dev server & build tool |
| Vanilla CSS | Custom styling (no UI library) |
| [DummyJSON Quotes API](https://dummyjson.com/quotes/random) | Random quote data source |
| `localStorage` | Client-side persistence for liked quotes |
| ESLint | Code quality and linting |

---

## 📁 Project Structure

```
motivation-dashboard/
├── public/                  # Static assets (favicon, etc.)
├── src/
│   ├── assets/              # Image/icon assets
│   ├── App.jsx              # Main application component
│   ├── App.css              # All component styles
│   ├── main.jsx             # React app entry point
│   └── index.css            # Global/base styles
├── index.html               # HTML shell
├── package.json             # Project metadata & dependencies
├── vite.config.js           # Vite configuration
├── eslint.config.js         # ESLint rules
└── README.md                # You are here!
```

---

## 🌐 API Reference

This app uses the free **[DummyJSON Quotes API](https://dummyjson.com/)**.

- **Endpoint:** `GET https://dummyjson.com/quotes/random`
- **Returns:** A random quote object with `id`, `quote`, and `author` fields.
- No API key required.

**Example response:**
```json
{
  "id": 42,
  "quote": "The future belongs to those who believe in the beauty of their dreams.",
  "author": "Eleanor Roosevelt"
}
```

---

## 🎨 Design Highlights

- **Warm amber & cream color palette** — calm and motivating tone.
- **Card-based layout** — clean visual hierarchy.
- **CSS-only loading spinner** — no extra animation library needed.
- **Smooth button transitions** — `transition: all 0.2s` for a polished feel.
- **Max-width layout** — centered 640px content for optimal readability.

---

## 👤 Author

**Your Name**
- GitHub: https://github.com/Yash-Daryani7

---


