# Experiment 6: Express Server Serving Multiple HTML Pages

## Aim
To create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the Node.js `fs/promises` module, with a `404` handler for unknown routes.

## Objectives
- Create an Express.js application using ES modules.
- Define routes for different URL paths.
- Asynchronously read and serve HTML files using `fs/promises` `readFile()`.

## Files
- `server.js` — Express server using `readFile()`, `path`, and `fileURLToPath`.
- `public/index.html` — Home Page (`/`).
- `public/about.html` — About Page (`/about`).
- `public/contact.html` — Contact Page (`/contact`).
- `package.json` — ES module project manifest.
- `package-lock.json` — Locked dependency versions.

## Steps to Run
```bash
cd Experiment-06-Express-HTML-Pages
npm install
npm start
```
Visit in browser:
- `http://localhost:3000/` → Home Page
- `http://localhost:3000/about` → About Page
- `http://localhost:3000/contact` → Contact Page
- `http://localhost:3000/services` → Page not found (`404`)

## Result
Successfully created an Express.js server that asynchronously reads and serves separate HTML pages for `/`, `/about`, and `/contact` and returns HTTP `404` for unknown routes.

## Screenshots
Save browser screenshots in `../output/`:
- `Experiment-06-Home.png`
- `Experiment-06-About.png`
- `Experiment-06-Contact.png`
- `Experiment-06-404.png`
