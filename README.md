# Justin Joji Mathew — Portfolio

A React + Vite version of the portfolio site, built to be developed further in VS Code.

## Setup

1. Make sure [Node.js](https://nodejs.org) (v18+) is installed.
2. Open this folder in VS Code.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open the URL it prints (usually `http://localhost:5173`) in your browser. The page hot-reloads as you edit files.

## Building for production

```bash
npm run build
```

This outputs a static site to the `dist/` folder, which you can deploy to Netlify, Vercel, GitHub Pages, etc.

## Where to edit things

- **All your content (name, bio, skills, projects, experience, education, contact links)** lives in one place:
  `src/data/portfolioData.js` — edit this file first for any text changes.
- **Your photo**: drop the image file into `src/assets/`, then in `src/data/portfolioData.js`:
  ```js
  import avatar from '../assets/your-photo.jpg';
  // ...
  avatarSrc: avatar,
  ```
- **Styling**: `src/index.css` — all colors are CSS variables at the top (`--bg`, `--accent`, etc.), so you can retheme the whole site by changing a few values.
- **Layout/structure of a section**: each section is its own component in `src/components/` (`Hero.jsx`, `About.jsx`, `Projects.jsx`, `Experience.jsx`, `Education.jsx`, `Contact.jsx`, `Nav.jsx`, `ScrollProgress.jsx`).
- **Scroll-reveal animation logic**: `src/hooks/useReveal.js` — a reusable hook already wired into each section.

## Project structure

```
portfolio-react/
├── index.html              # Vite entry HTML (loads fonts + mounts React)
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx             # React root
│   ├── App.jsx               # Assembles all sections
│   ├── index.css             # All styles
│   ├── data/
│   │   └── portfolioData.js  # ← Your content lives here
│   ├── hooks/
│   │   └── useReveal.js      # Scroll-reveal animation hook
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   └── Contact.jsx
│   └── assets/                # Put images (your photo, etc.) here
```

## To do

- [ ] Add your real LinkedIn and GitHub URLs in `src/data/portfolioData.js`
- [ ] Add your photo to `src/assets/` and wire it up (see above)
