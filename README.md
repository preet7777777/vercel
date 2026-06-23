# 💕 Forever Starts Now — A Love Website for Kashvi

A romantic, single-page proposal keepsake built with **Next.js 16**, **Tailwind CSS v4**, and **Framer Motion**.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run locally
npm run dev
# Open http://localhost:3000
```

---

## 📸 Adding Your Photos

1. Navigate to the `public/photos/` directory.
2. Replace the placeholder images with your own photos, named:
   - `1.jpg`
   - `2.jpg`
   - `3.jpg`
   - `4.jpg`
   - `5.jpg`
   - `6.jpg`
3. Photos can be `.jpg`, `.png`, or `.webp` — just update the file extensions in the `CONFIG` object inside `src/app/page.tsx` if you use a different format.

> **Tip:** For best results, use landscape or square photos. They will be cropped to a 4:5 portrait ratio in the gallery grid.

---

## ✍️ Editing Content

All text content lives in a **single `CONFIG` object** at the top of:

```
src/app/page.tsx
```

Open that file, find the `CONFIG` constant (right at the top, clearly labelled), and edit:

| Section | What to Edit |
|---|---|
| **Hero** | `CONFIG.hero` — her name, headline, date |
| **Our Story** | `CONFIG.timeline` — dates, titles, and descriptions for each milestone |
| **Why I Love You** | `CONFIG.reasons` — 6 cards with emoji, title, and text |
| **Photo Gallery** | `CONFIG.photos` — image paths and captions |
| **Our Future** | `CONFIG.future` — paragraphs and dream cards |
| **A Letter** | `CONFIG.letter` — salutation, paragraphs, closing, signature |
| **Ending** | `CONFIG.ending` — the final line |

---

## 🌐 Deploy to Vercel

### Option 1: GitHub + Vercel (Recommended)

1. Push this repo to GitHub:
   ```bash
   git add .
   git commit -m "Forever starts now 💕"
   git push origin main
   ```
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **"Add New Project"** → Import your GitHub repo.
4. Vercel auto-detects Next.js — just click **Deploy**.
5. Done! Share the URL with Kashvi 💌

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts. That's it.

---

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Fonts:** Playfair Display (headings) + Inter (body) via `next/font/google`
- **Deployment:** Vercel (static, no backend)

---

## 📁 Project Structure

```
├── public/
│   └── photos/          ← Drop your 6 photos here (1.jpg – 6.jpg)
├── src/
│   └── app/
│       ├── globals.css  ← Theme colors, animations, utilities
│       ├── layout.tsx   ← Root layout with fonts & metadata
│       └── page.tsx     ← THE page — all sections + CONFIG object
├── next.config.ts
├── package.json
└── README.md
```

---

Made with love 💕
# vercel
