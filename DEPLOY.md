# Deployment Guide — GitHub + Hostinger

This site is a **static export** (`next.config.mjs` → `output: 'export'`). `npm run build`
produces a `./out` folder of plain HTML/CSS/JS. That folder runs on **any** Hostinger plan —
you do **not** need a Node.js server.

---

## Part 1 — Push to GitHub

From the project folder:

```bash
git init
git add .
git commit -m "LEEYAN COFFEE website"
git branch -M main
```

Create the remote repo, then push. Easiest with the GitHub CLI:

```bash
# Option A — GitHub CLI (recommended)
gh repo create leeyan-coffee --private --source=. --remote=origin --push

# Option B — manual: create an empty repo at github.com first, then:
git remote add origin https://github.com/<your-username>/leeyan-coffee.git
git push -u origin main
```

> `node_modules/` and `out/` are gitignored — only source is committed.

---

## Part 2 — Deploy to Hostinger

Pick **one** method.

### ✅ Method A — Manual upload (simplest, any plan)

1. Locally run:
   ```bash
   npm install
   npm run build
   ```
2. Open **hPanel → Files → File Manager** (or connect via FTP with FileZilla).
3. Go into **`public_html`** (delete the default `default.php` / placeholder files).
4. Upload **everything _inside_ `./out`** (not the `out` folder itself) into `public_html`.
   - Tip: zip the contents of `out`, upload the zip, then **Extract** in File Manager.
   - Make sure the hidden **`.htaccess`** file is uploaded too (enable "show hidden files").
5. Visit your domain — done. ✅

Re-deploy = rebuild locally and re-upload `out`.

---

### ⚙️ Method B — Automatic CI/CD (GitHub Actions → FTP)

A workflow is included at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).
Every push to `main` builds the site and uploads `out/` to Hostinger over FTP.

**Setup:**
1. In hPanel → **Files → FTP Accounts**, note/create an FTP account (host, username, password).
2. In your GitHub repo → **Settings → Secrets and variables → Actions**, add:
   | Secret | Value (example) |
   |--------|-----------------|
   | `FTP_SERVER` | `ftp.leeyancoffee.com` (or the IP from hPanel) |
   | `FTP_USERNAME` | your FTP username |
   | `FTP_PASSWORD` | your FTP password |
3. Confirm `server-dir` in the workflow matches your setup (usually `./public_html/`;
   for an addon/secondary domain it may be `./domains/leeyancoffee.com/public_html/`).
4. Push to `main` → check the **Actions** tab. The site deploys automatically. ✅

---

### 🖥 Method C — Run as a Node.js app (only if you truly need SSR)

Not required for this site, but if you later add server features:
1. Requires a Hostinger **Business** plan or **VPS** (has the Node.js app selector).
2. Remove `output: 'export'` from `next.config.mjs`.
3. In hPanel → **Advanced → Node.js**, create an app:
   - **Application root:** your uploaded project folder
   - **Startup file / command:** `npm run start` (after `npm run build`)
   - **Node version:** 18 or 20
4. Run `npm install` and `npm run build` via the panel's terminal, then start the app.

> For a marketing site, **Method A or B (static) is faster, cheaper, and more secure.**

---

## Custom domain & HTTPS

- Point your domain's nameservers/DNS to Hostinger (hPanel shows the exact records).
- Enable the free **SSL certificate** in hPanel → **Security → SSL**.
- The bundled `.htaccess` already forces HTTPS and sets caching + security headers.

## Post-launch checklist

- [ ] Replace stock photos in `lib/content.ts` (`IMAGES`) with real product/farm photos.
- [ ] Update `CONTACT` (email, phone, address) in `lib/content.ts`.
- [ ] Add your Web3Forms key so the contact form emails you (see `README.md`).
- [ ] Replace the placeholder logo (`components/logo.tsx`, `app/icon.svg`) with the real brand mark.
- [ ] Update `SITE_URL` in `app/layout.tsx` to the final domain.
