# Haley Jade Carnagie — Seminar 1 Portfolio

E-portfolio for Haley Jade Carnagie, student ID 2101611, HRM 4006 & AISM 4015, University of Technology, Jamaica.

The site uses React, Tailwind CSS, and Vite. Portfolio text, captions, and image paths live in `src/data/portfolio.js`. Photos and documents live in `public/evidence`.

## Local run

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

To check the production build:

```bash
npm run build
npm run preview
```

## Edit content later

1. Change essays, captions, or links in `src/data/portfolio.js`.
2. Replace or add images in `public/evidence`, then point the matching `src` in `src/data/portfolio.js` to the new file.
3. Run `npm run dev` and review the page before deploying again.

## Vercel deploy

1. Install the Vercel CLI if needed: `npm install -g vercel`
2. From this folder, run `vercel`
3. Follow the prompts and accept the Vite defaults
4. For a production URL, run `vercel --prod`

You can also import the project in the Vercel dashboard. Set the framework to Vite. The build command is `npm run build` and the output directory is `dist`. `vercel.json` sends unknown routes back to the app so section links keep working.
