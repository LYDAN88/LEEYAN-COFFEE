# LEEYAN COFFEE — Corporate Website

Premium bilingual (EN/VI) marketing website for **LEEYAN COFFEE**, a Vietnamese coffee
exporter. Built with **Next.js 14 + TypeScript + Tailwind CSS** and exported as a fully
**static site** — deployable on any hosting, including all Hostinger plans.

![Stack](https://img.shields.io/badge/Next.js-14-black) ![Static](https://img.shields.io/badge/output-static%20export-blue) ![i18n](https://img.shields.io/badge/i18n-EN%20%2F%20VI-green)

---

## ✨ Features

- **Bilingual** English / Vietnamese with an instant client-side toggle (English rendered in the static HTML for international SEO).
- **Sections:** Hero, certifications bar, About & Origins, Products (Robusta / Arabica / Roasted / Instant), Capabilities, Export process, Quality & certifications, Sustainability, Testimonials, Contact / Quote form, Footer.
- **Design system:** warm coffee palette, Playfair Display + Inter, accessible focus states, reduced-motion support, WCAG-minded contrast.
- **Responsive** from 375px phones to large desktops.
- **SEO:** metadata, Open Graph, Twitter cards, JSON-LD Organization schema, `robots.txt`.
- **Static contact form** via [Web3Forms](https://web3forms.com) (with a `mailto:` fallback until you add a key).
- **Zero runtime server** — pure HTML/CSS/JS in `out/`.

---

## 🚀 Quick start

```bash
npm install       # install dependencies
npm run dev       # local dev at http://localhost:3000
npm run build     # produce the static site in ./out
npm run serve     # preview the built ./out locally
```

## 📦 Build output

`npm run build` writes the complete site to **`./out`**. That folder is what you upload to
Hostinger (see [`DEPLOY.md`](./DEPLOY.md)).

---

## 🛠 Customization

| What | Where |
|------|-------|
| **All text (EN & VI)** | [`lib/content.ts`](./lib/content.ts) |
| **Company email / phone / address** | `CONTACT` object in [`lib/content.ts`](./lib/content.ts) |
| **Photos** | `IMAGES` object in [`lib/content.ts`](./lib/content.ts) — replace Unsplash URLs with your own |
| **Colors** | `theme.extend.colors` in [`tailwind.config.ts`](./tailwind.config.ts) |
| **Fonts** | `app/layout.tsx` (`next/font`) |
| **Logo mark** | [`components/logo.tsx`](./components/logo.tsx) + `app/icon.svg` |
| **Contact form backend** | `WEB3FORMS_KEY` in [`components/sections.tsx`](./components/sections.tsx) |

### Enabling the contact form
1. Sign up (free) at **https://web3forms.com** with the company email.
2. Copy your **Access Key**.
3. Paste it into `WEB3FORMS_KEY` in `components/sections.tsx`.
4. Rebuild. Submissions now arrive by email. (Before you add a key, the form opens the
   visitor's mail client pre-filled — nothing breaks.)

---

## 📁 Project structure

```
leeyan-coffee/
├── app/
│   ├── layout.tsx        # fonts, SEO metadata, JSON-LD, providers
│   ├── page.tsx          # composes all sections
│   ├── globals.css       # theme + component utilities
│   └── icon.svg          # favicon
├── components/
│   ├── header.tsx        # sticky nav + language toggle + mobile menu
│   ├── sections.tsx      # Hero, About, Products, Process, Contact, …
│   ├── language-provider.tsx
│   ├── reveal.tsx        # scroll-reveal animation
│   ├── logo.tsx
│   └── icons.tsx         # inline SVG icon set
├── lib/
│   └── content.ts        # ← all bilingual copy & config
├── public/robots.txt
├── next.config.mjs       # output: 'export'
└── DEPLOY.md             # GitHub + Hostinger instructions
```

---

Built with the **UI/UX Pro Max** design-intelligence skill. Sample content & stock imagery —
replace with official LEEYAN COFFEE brand assets before going live.
