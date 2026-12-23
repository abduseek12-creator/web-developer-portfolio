# Web Developer Portfolio

A responsive React + Vite portfolio website for presenting web development services and projects.

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite (usually http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```
The production files are generated in `dist/`.

## Before publishing: personalize these placeholders
Search the project for:
- `abduseekwebdevelopment@gmail.com` — replace with your real business email in `src/App.jsx`.
- `https://www.linkedin.com/` — replace with your LinkedIn profile URL.
- `https://github.com/` — replace with your GitHub profile URL.
- The business identity and copy in `src/App.jsx` and `index.html`, if desired.

The ADMA TaskFlow live project link is already included:
https://adma-taskflow.onrender.com

## Deploy to Render
1. Push this project to a new GitHub repository.
2. In Render choose **New + → Static Site** and connect the repository.
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`
5. Deploy.

No backend is required for this portfolio. The contact form opens the visitor's email application using a `mailto:` link. Replace the placeholder email before launch.

## Notes
- Project preview images are local SVG files in `public/`.
- The site uses Google Fonts (DM Sans and Manrope); system fallbacks are provided.
- The portfolio is an original design and is not a pixel-for-pixel copy of the referenced portfolio.


Personal portrait: `public/abdusemed-kedir.webp`.
