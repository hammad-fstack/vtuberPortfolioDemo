# VTuber Portfolio Landing Page Template

A modern, dark-themed, responsive single-page VTuber portfolio template built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**. Designed as a reusable client showcase template with zero external images and centralized content management.

## Features

- **16 Complete Sections**: Sticky Navbar, Hero (with Live/Offline badge), Animated Stats Strip, About & Lore Profile, Model Showcase (Full Body / Expressions / Outfits / Emotes), Weekly 7-Day Schedule (with `.ics` calendar export), Streams Hub, Content Categories, Masonry Fan Art Gallery with Lightbox Modal, Merch Store Preview, Support / Membership Tiers, Discord Community Card & Rules, Accessible FAQ Accordion, Sponsors & Collabs, Validated Contact Form, and Footer.
- **Placeholder Image System**: Every visual slot uses `<ImagePlaceholder label size aspectRatio />` with recommended pixel dimensions and zero external image dependencies.
- **Single-File Content Config**: Swap all text, links, schedules, merch, and credits in `src/content.js`.
- **Theme Variables**: Customize colors in one place inside `src/index.css`.

---

## 1. How to Run Locally

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## 2. How to Edit Content (`src/content.js`)

All text, placeholder labels, social handles, schedule slots, stats, merch items, tiers, FAQ items, sponsors, and credits live in **`src/content.js`**:

1. Open `src/content.js`.
2. Update `meta.vtuberName`, `meta.tagline`, and `meta.email`.
3. Replace placeholder strings inside `hero`, `socials`, `stats`, `about`, `modelShowcase`, `schedule`, `streams`, `categories`, `fanArt`, `merch`, `support`, `community`, `faq`, `sponsors`, `contact`, and `footer`.
4. To swap `<ImagePlaceholder />` boxes for real client artwork later:
   - Place client assets inside `public/images/` or `src/assets/`.
   - Update `src/components/ui/ImagePlaceholder.jsx` to optionally accept an `src` prop and render `<img>` when provided while keeping the placeholder fallback when `src` is omitted.
5. Also update the SEO & Open Graph `<meta>` tags in `index.html` and replace `public/favicon.svg` with your client's icon.

---

## 3. How to Change Theme Colors

All palette tokens are defined at the top of **`src/index.css`** under `:root`:

```css
:root {
  --color-bg: #07060e;
  --color-bg-elevated: #0e0c1b;
  --color-surface: rgba(20, 17, 38, 0.72);
  --color-border: rgba(168, 85, 247, 0.22);
  --color-accent-purple: #a855f7;
  --color-accent-pink: #ec4899;
  --color-accent-cyan: #22d3ee;
  --scrollbar-thumb: #8b5cf6;
  --scrollbar-track: #0d0b18;
}
```

Adjust `--color-accent-purple`, `--color-accent-pink`, and `--color-accent-cyan` (plus the background tokens if desired) to instantly re-theme gradients, borders, glows, scrollbars, and buttons across the entire page.

---

## 4. How to Deploy (Vercel / Netlify)

### Deploy on Vercel

1. Push this project folder to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your repository.
3. Vercel automatically detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

### Deploy on Netlify

1. Push this project folder to GitHub, GitLab, or Bitbucket (or drag-and-drop the `dist/` folder after running `npm run build`).
2. Go to [app.netlify.com](https://app.netlify.com) and click **Add new site → Import an existing project**.
3. Use these build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Click **Deploy site**.
