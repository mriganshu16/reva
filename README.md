# Reva — Personal Stylist

A mobile-first React web app with Gen-Z desi personality. All data stays in localStorage; only Grok API calls leave your device.

## Setup

```bash
npm install
cp .env.example .env
# Add your Grok API key to .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Environment

Create `.env` in the project root:

```
VITE_GROK_KEY=your_api_key_here
```

You can also paste a key in **Settings → AI Brain** (stored in localStorage as override).

## Stack

- React + Vite
- Tailwind CSS v4
- Framer Motion
- Google Fonts: Syne + DM Sans

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run preview` — preview production build
