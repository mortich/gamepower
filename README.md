# GamePower — Static Storefront (site2)

This folder contains a static storefront demo for GamePower.

Quick start (local):

```bash
# run a simple HTTP server in the site2 folder
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Notes:
- Product images are replaced with `placeholder-product.svg`.
- Orders are stored in LocalStorage (`gamepower_cart`, `gamepower_orders`).
- To enable email notifications (client-side) copy `email-config.sample.json` to `email-config.json` and fill EmailJS IDs.

Files of interest:
- `catalog-data.js` — product list (added Dell XPS 13 with id 11)
- `catalog.html`, `listing-detail.html`, `search-results.html` — front-end pages
- `checkout.html`, `checkout.js` — checkout flow and EmailJS integration

To publish with GitHub CLI (`gh`):

```bash
cd "s:/Stas/sites1/site2"
# create repo (replace USERNAME/REPO and select public/private when prompted)
gh repo create USERNAME/REPO --public --source=. --remote=origin --push
```
