# No Mercy Open Air Festival – website

Single-page React (Vite) site, built to match the Figma design. Static output, no server, deploys free on **Cloudflare Pages**.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to /dist
```

## Deploy to Cloudflare Pages (connect once, auto-deploys on every push)
1. Push this project to https://github.com/devonevents00/nomercy-website (branch `main`).
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Import an existing Git repository**.
3. Pick `devonevents00/nomercy-website` → **Begin setup**.
4. Build settings:
   - Framework preset: **Vite** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
5. **Save and Deploy**. You get a `*.pages.dev` URL; custom domains can be added under the project's *Custom domains* tab.

## Images
Put your final images in `public/images/` using these exact names (WebP, quality ~75). Missing images fall back to a colour gradient, so the site never looks broken.

| File | Size (2× retina) |
|---|---|
| `hero.webp` | 1920 × 960 |
| `about.webp` | 900 × 460 |
| `stage-main.webp`, `stage-valley.webp`, `stage-chaos.webp` | 728 × 280 |
| `gallery-1.webp` … `gallery-6.webp` | 1200 × 444 |
| `map.webp` | 1760 × 600 |

In Figma: select the image layer → Export → WebP.
Keep the hero under ~250 KB and the rest under ~120 KB each for fast loading.

## Editing content
Everything (text, dates, links, lineup, ticket types, pin positions, social URLs) is in `src/data.js`.
Colours and fonts are CSS variables at the top of `src/styles.css` and match the Figma variables.
**Update the event dates** in `src/data.js` – they currently read May 22 – May 24, 2026.

## Forms
The ticket order and newsletter forms validate in the browser. By default they open the visitor's e-mail app addressed to the festival e-mail.
To receive submissions without that, create a Formspree (or similar) form and set `VITE_FORM_ENDPOINT` to its URL in Cloudflare Pages → Settings → Environment variables (or in a local `.env`). See `.env.example`.

## Navigation
Nav, footer links and buttons scroll to sections (`#tickets`, `#stages`, `#gallery`, `#about`, `#visitors`, `#contact`) with the active section highlighted. "merch" currently points to Contact, since there is no merch section yet.
