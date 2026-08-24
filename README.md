# Mparo Guest Apartment Hotel — Website

A five-page hotel website (Home, Services, Gallery, About Us, Contact Us) built as a
single React application. No backend required — it's a static site.

## What's inside

```
mparo-guest-apartment-hotel/
├── index.html          ← page shell Vite serves
├── package.json
├── vite.config.js
├── public/
│   └── images/           ← all 15 real photos, as plain .jpg files
├── src/
│   ├── main.jsx          ← mounts the app
│   └── MparoSite.jsx     ← the entire site (all 5 pages)
└── README.md            ← this file
```

The layout, all 5 pages, and every animation live in `src/MparoSite.jsx`. Photos
are plain `.jpg` files in `public/images/` — open that folder to see or replace
them; the code just references them by filename (e.g. `/images/roomCozy.jpg`).

## Running it locally

You'll need [Node.js](https://nodejs.org) (version 18 or newer) installed.

**Important — do this first, every time you download a fresh copy:**

```bash
npm install
```

This downloads the project's dependencies into a `node_modules` folder — Vite,
React, etc. **Nothing will run until this finishes successfully.** If you skip
it and go straight to `npm run dev`, you'll get an error like `'vite' is not
recognized as an internal or external command` — that just means `npm install`
hasn't been run yet (or didn't finish), not that anything is broken.

Once that completes:

```bash
npm run dev
```

Then open the local address it prints (usually `http://localhost:5173`) in your
browser. Changes you make to `src/MparoSite.jsx` will reload automatically.

**Note:** the script is called `dev`, not `start` — so it's `npm run dev`,
not `npm start`.


## Building for deployment

```bash
npm run build
```

This creates a `dist/` folder containing the finished, optimized static site —
plain HTML/CSS/JS. That `dist/` folder is what you upload to hosting.

## Where to host it

Any static hosting works, since there's no backend:

- **Netlify** or **Vercel** — drag-and-drop the `dist/` folder after building, or
  connect the project via GitHub for automatic deploys. Both have generous free tiers.
- **Your own domain / cPanel hosting** — upload the contents of `dist/` to your
  `public_html` folder.
- **WordPress** — if Mparo ends up on WordPress, a developer can either embed the
  built site as a custom page template, or use this code as the visual reference
  to rebuild the design directly in Elementor/your page builder of choice.

## Things to know before going live

- **Contact forms** — submit automatically to `mparoguestapartments@gmail.com` using
  [FormSubmit](https://formsubmit.co), a free service that needs no signup or
  API key. **Important first-time step:** the very first submission ever sent
  triggers a one-time confirmation email from FormSubmit to that inbox — open
  it and click the activation link once. Until that's done, submissions won't
  be delivered (they'll silently fail, and the form will show a fallback
  "email us directly" link instead). After activation, every future submission
  arrives normally, with no further steps needed. If the automatic send ever
  fails (e.g. no internet), the form falls back to a manual "email us
  directly" link so a message is never lost.
- **WhatsApp button** — opens `wa.me` with your number pre-filled. Update the
  number by searching for `WHATSAPP_NUMBER` in `MparoSite.jsx`.
- **Google Maps** — currently embeds a text-search result for "Mparo, Hoima,
  Uganda". For a pin on your exact verified location, search your business on
  Google Maps, use Share → Embed a map, and swap the `src` URL (search for
  `google.com/maps` in `MparoSite.jsx` — there are two spots, About and Contact
  pages).
- **Photos** — plain `.jpg` files in `public/images/`. To swap one, just
  overwrite the file with the same name (or add a new one and update the
  matching path in the `REAL_PHOTOS` object near the top of `MparoSite.jsx`).
- **Routing** — pages switch via React state, not real URLs (so `/services`
  isn't a real address you can link to directly yet). If you want shareable
  page URLs, a developer can swap this for `react-router-dom` in about
  15 minutes — the page components are already cleanly separated, so it's a
  mechanical change, not a rebuild.

## Brand reference

- **Colors**: maroon `#6E2A2A`, gold `#B08D3E`, cream `#F7F1E7` — defined in the
  `COLORS` object at the top of `MparoSite.jsx`.
- **Fonts**: Fraunces (headings) and Work Sans (body), loaded from Google Fonts.
