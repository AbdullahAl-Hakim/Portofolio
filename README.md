# Portofolio — Abdullah Al-Hakim

Interactive personal web portfolio & software releases showcase built from scratch with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4** — styled with a Tokyo zine / duotone screenprint aesthetic and custom variable typography.

🔗 **Live Demo:** [portofolio-pi-jade-92.vercel.app](https://portofolio-pi-jade-92.vercel.app)

---

## Features

- **Editorial Zine Layout:** Custom duotone screenprint accents, grain overlay, live ticker, and contextual cursor label.
- **Portfolio Sections:** `Hero`, `Works`, `Journey`, `About`, `Laras`, `Guestbook`, and `Contact`.
- **Interactive Visit Receipt:** Generates a session receipt complete with a Japanese Hanko stamp and one-click PNG export.
- **Releases Catalog (`#/rilis`):** Dedicated hash-routed catalog and detail view for downloading desktop/Android builds and checking release notes, with QR code support.
- **Contact Form:** Integrated with [Web3Forms](https://web3forms.com/) via `VITE_WEB3FORMS_KEY`.

---

## Tech Stack

- **Framework:** React 19, TypeScript 5.9, Vite 7
- **Styling:** Tailwind CSS v4, `clsx`, `tailwind-merge`
- **Typography:** `@fontsource-variable/anybody`, `@fontsource-variable/instrument-sans`, `@fontsource/dm-mono`
- **Icons & Utilities:** `@phosphor-icons/react`, `qrcode`, `vite-plugin-singlefile`

---

## Project Structure

```text
src/
├── assets/       # Duotone artwork, previews, and media assets
├── components/   # TopBar, LiveTicker, CursorLabel, shared UI
├── data/         # Profile content and releases catalog data
├── hooks/        # Custom React hooks
├── lib/          # Session tracking & helpers
├── sections/     # Hero, Works, Journey, About, Laras, Guestbook, Contact, Receipt, ReleasesView
└── utils/        # Utility functions
```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and add your Web3Forms access key:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_WEB3FORMS_KEY=your_web3forms_access_key
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   npm run preview
   ```
