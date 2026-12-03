# Developer Portfolio (React + Vite + Tailwind v4 + Framer Motion)

## Run it
    npm install
    npm run dev

## Build for production
    npm run build        # output goes to /dist

## Customise
- All content (name, projects, skills, experience, reviews) is in `src/data/portfolio.js`.
- Colours and fonts are in `src/index.css` under `@theme`.

## Contact form and reviews (no backend needed)
1. Create a free form at https://formspree.io
2. Paste its URL into `formUrl` in `src/data/portfolio.js`.
3. Messages and review submissions arrive in your email.
4. To publish a review: copy it into the `reviews` array, then redeploy.

## Deploy free
Push to GitHub, then import the repo on Vercel or Netlify (build: `npm run build`, output: `dist`).
