# Feodosii Shapovalov — Portfolio

Personal portfolio site for Feodosii Shapovalov, a Front End Developer. Built as a single-page dark-themed site with a glassmorphic design, plus an AI chat widget that answers questions about my background as if it were me.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack)
- React 19 + TypeScript
- Plain CSS (no Tailwind) — custom dark/glassmorphic theme in `app/globals.css`
- [lucide-react](https://lucide.dev) for icons
- [OpenRouter](https://openrouter.ai) for the "Digital Twin" chat feature

## Features

- Responsive one-page layout: Hero, About, Experience, Portfolio, Contact
- "Digital Twin" chat widget — a floating chat that answers visitor questions about my skills, experience, and availability using an LLM via OpenRouter
- Downloadable résumé (PDF)

## Getting started

Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/Feodosij/portfolio-nextjs.git
cd portfolio-nextjs
npm install
```

Create a `.env` file in the project root with your OpenRouter API key (needed for the chat widget):

```
OPENROUTER_API_KEY=your_key_here
```

Then start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
app/
  page.tsx              # the single-page layout (all sections)
  layout.tsx             # global header, footer, fonts, metadata
  globals.css            # design system + all styling
  api/chat/route.ts      # server route that proxies chat messages to OpenRouter
  components/
    DigitalTwinChat.tsx  # the floating chat widget
public/                  # static assets (résumé PDF, favicon)
```
