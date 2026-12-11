# Rajat Agrawalla — Portfolio

A personal portfolio website built with React, TypeScript, and Vite. It features animated sections and an interactive 3D character.

![Portfolio preview](public/images/preview.png)

## Tech stack

- React 18 and TypeScript
- Vite
- GSAP
- Three.js with React Three Fiber and Drei
- CSS

## Getting started

Requires Node.js 18 or newer.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite to view the site.

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Keep the Vite framework preset, build command `npm run build`, and output directory `dist`.

No environment variables are required for the current site.

## Project structure

```text
public/       Static images, 3D models, and Draco decoder files
src/
  components/ Portfolio sections, reusable UI, and component styles
    Character/ 3D character and rendering utilities
    utils/     Animation and UI helpers
  context/    React context providers
  data/       Static application data
  assets/     Bundled application assets
```

The character model is loaded from `public/models/character.enc`. GSAP plugins are imported from the official `gsap` package; the trial package is not used.

## License

This project is available under the [MIT License](LICENSE).
