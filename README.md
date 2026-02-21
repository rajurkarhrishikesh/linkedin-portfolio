# LinkedIn Portfolio

A production-ready portfolio website built with React, Vite, and Tailwind CSS. Populate it with your real LinkedIn data using the included extraction script.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Extracting Your LinkedIn Data

1. Open your LinkedIn profile page in Chrome while logged in
2. Scroll **all the way down** to load every section, then scroll back up
3. Open DevTools (`F12`) → **Console** tab
4. Paste the contents of `scripts/linkedin-extractor.js` and press Enter
5. A `profile.json` file will download automatically (also copied to clipboard)
6. Replace `src/data/profile.json` with the downloaded file

The extraction script pulls:

- Profile photo & banner image
- Name, headline, location
- About section
- Experience (all roles, descriptions, dates, company logos)
- Education
- Certifications
- Skills (with endorsement counts)
- Projects
- Publications
- Honors & awards
- Volunteer experience
- Recommendations

## Project Structure

```
linkedin-portfolio/
├── public/
│   └── favicon.svg
├── scripts/
│   └── linkedin-extractor.js    # Browser console script
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── Testimonials.jsx
│   ├── data/
│   │   └── profile.json         # Your LinkedIn data goes here
│   ├── hooks/
│   │   ├── useReveal.js         # Scroll-triggered animations
│   │   └── useTheme.js          # Dark/light theme persistence
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Customization

### Adding Social Links

Edit `src/data/profile.json` — the `basics` object supports these fields:

```json
{
  "basics": {
    "email": "you@example.com",
    "website": "https://yoursite.com",
    "github": "https://github.com/you",
    "linkedin": "https://linkedin.com/in/you",
    "twitter": "https://x.com/you"
  }
}
```

### Updating Meta Tags

Edit `index.html` to set your own `<title>`, OpenGraph tags, and description.

### Theme Colors

Edit the `accent` color palette in `tailwind.config.js` to match your brand.

## Building for Production

```bash
npm run build
```

Output goes to `dist/`. Preview it locally:

```bash
npm run preview
```

## Deployment

The `dist/` folder is a fully static site. Deploy to any static host:

### Vercel

```bash
npx vercel --prod
```

### Netlify

```bash
npx netlify deploy --dir=dist --prod
```

### GitHub Pages

Push the `dist/` folder to a `gh-pages` branch, or use the GitHub Pages action.

### Any Static Host

Upload the contents of `dist/` to your server's public directory.

## Tech Stack

- **React 18** — UI components
- **Vite 6** — Build tool with HMR
- **Tailwind CSS 3** — Utility-first styling
- **Vanilla JS** — Intersection Observer animations, no heavy animation libs

## Features

- Responsive layout (mobile, tablet, desktop)
- Dark mode / light mode with localStorage persistence
- Scroll-triggered reveal animations
- Animated skill bars
- Glass-morphism card design
- Semantic HTML with WCAG basics
- Optimized production build (~55 KB gzipped)
