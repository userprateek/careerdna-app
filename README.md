# CareerDNA Frontend

Frontend application for CareerDNA, built with Next.js App Router and TypeScript.

## Stack

- Next.js 16
- React 19
- TypeScript
- SCSS
- Jotai
- Framer Motion
- ESLint
- Prettier

## Getting Started

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run format
npm run format:check
```

## Environment Setup

1. Copy `.env.example`
2. Create your local environment file as `.env.local`
3. Update the values as needed

Current environment structure:

- `NEXT_PUBLIC_APP_NAME`
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_API_BASE_URL`

## Styling

- Global SCSS entry: `src/styles/app.scss`
- Component styles: SCSS modules
- Shared style primitives live under `src/styles/abstracts` and `src/styles/base`

## Import Aliases

Use absolute imports from `src` with the configured aliases.

Examples:

```ts
import "@/styles/app.scss";
import styles from "@/app/page.module.scss";
```

## Project Notes

- Uses App Router
- Uses functional components only
- Keeps the codebase modular and type-safe
- Avoids Tailwind, Redux, Zustand, and Material UI
