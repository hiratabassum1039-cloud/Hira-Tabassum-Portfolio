# Hira Tabassum portfolio

Static site: HTML, CSS and JavaScript. No framework, build step or packages to install.

## Run locally
1. Install Node.js 18 or newer.
2. In this folder run `npm start`.
3. Open http://localhost:3000

## Deploy on Vercel
- Website: push this folder to a GitHub repository, then on vercel.com choose Add New > Project, import it and click Deploy. Keep the preset as "Other".
- Command line: run `npx vercel` in this folder, then `npx vercel --prod`.

## Files
- `index.html`: all sections and text
- `css/styles.css`: styling and animations (later rules override earlier ones)
- `js/main.js`: navigation, accordions, form, project images, decorations
- `assets/`: photos, app screens and the Inter font (with its licence)

## Contact form
It does not send email yet. Put your form service URL in `ENDPOINT` in `js/main.js`.
