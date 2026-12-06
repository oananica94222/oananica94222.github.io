# Oana Nica — Portfolio

A one-page portfolio site built with React and Vite.

## Run it locally

```bash
npm install
npm run dev       # development server with live reload
```

## Edit the content

All text lives in `src/data.js`: profile, skills, experience, projects, education and languages.
Change it there and the site updates. You don't need to touch the components.

- Photo: `public/photo.jpg`
- Hero slideshow photos: `public/photo.jpg` and `public/gallery/` (order and crop are set in `heroSlides` in `src/data.js`)
- Mouse effects (cursor, particles, tilt, magnetic buttons) live in `src/effects.jsx`. They switch off automatically on touch screens and for visitors who prefer reduced motion.

## Build for hosting

```bash
npm run build     # outputs the static site to dist/
npm run preview   # check the built site at http://localhost:4173
```

Upload the `dist/` folder to any static host, such as GitHub Pages, Netlify or Vercel.
