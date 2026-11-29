# UPNEXT — Personal Collection

A dark, editorial wishlist / personal product showroom. Built with plain HTML, CSS and JavaScript; no build step or framework required.

## Run locally

Open `index.html` in a browser. Product data is saved in that browser using `localStorage`.

## Publish with GitHub Pages

1. Create a GitHub repository (for example `upnext`).
2. Upload **all files and folders** in this project, keeping the folder structure (`icons/`, `manifest.webmanifest`, `sw.js`, etc.).
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Open the HTTPS URL GitHub Pages gives you.

## Install on your phone

- **Android / Chrome:** open the GitHub Pages HTTPS address. Use the **Install app** button when Chrome offers installation, or Chrome menu → Install app / Add to Home screen.
- **iPhone / Safari:** open the site, tap Share, then **Add to Home Screen**.

The site must be hosted over HTTPS for service workers and normal PWA installation. GitHub Pages provides HTTPS. The service worker caches the app shell for offline reopening; externally hosted product photos still need an internet connection.

## Included features

- Responsive editorial product presentation, featuring the Ecoroad EC10.
- Add, edit and remove products; category, price, image URL, store URL and notes.
- Wishlist / saving / owned states, savings progress, filters and sorting.
- Local browser storage.
- PWA manifest, app icons, install prompt and offline app shell.

## Ecoroad EC10 reference

The initial EC10 entry uses the EU product image and product page. Specs shown in the hero are based on the EU product listing: 750W rated motor, up to 56 km claimed range, 40 km/h listed top speed and 10-inch pneumatic tyres. Price can change; check the linked store page for the current price and local road rules before purchase.
