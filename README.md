# Md Fahad Ali — Portfolio Website

Next.js 15 + MUI + TypeScript portfolio with full admin dashboard.
All data stored in **localStorage** — no server, works on Netlify perfectly.

---

## Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
# → http://localhost:3000/login  (dashboard)
```

## Dashboard Login
- Username: `fahad`
- Password: `fahad998877`

To change: edit `lib/research-store.ts` → `const CREDENTIALS = { ... }`

---

## Deploy to Netlify

**Option A — Git (recommended)**
1. Push to GitHub
2. Import repo at app.netlify.com
3. Build command: `npm run build`  |  Publish dir: `.next`
4. Plugin `@netlify/plugin-nextjs` is already configured in `netlify.toml`

**Option B — Manual**
```bash
npm run build
npx netlify-cli deploy --prod --dir .next
```

---

## Dashboard Sections
| Tab | What you can manage |
|---|---|
| Home & About | Profile photo, bio, taglines, institution, CV (PDF) |
| Research | Add/edit/delete items with multiple photos + image slider |
| Projects | Edit project cards with images |
| Skills | Skill groups with adjustable progress bars |
| Publications | Add with PDF upload + DOI/URL link |
| Gallery | Masonry photo gallery with categories |
| Contact | Email, LinkedIn, ORCID, GitHub, ResearchGate, phone |
| Theme | 6 color presets + custom hex color picker |

---

## Why localStorage works on Netlify
Netlify deploys this as a **static Next.js site**. There is no server to write to.
All content (text, images as base64, PDFs as base64) lives in the visitor's browser localStorage.
This means:
- ✅ Works perfectly on Netlify free tier
- ✅ Fast, no API calls
- ✅ Add/edit/delete works without any backend
- ⚠️ Data is per-browser — use the same browser/device as admin
