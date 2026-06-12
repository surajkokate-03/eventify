# Eventify — Event Management Platform Website

> A modern, fully responsive event organizer website built with pure HTML5, CSS3, and Vanilla JavaScript. No frameworks, no build tools — deploys directly to GitHub Pages.

![Eventify Preview](https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80&auto=format&fit=crop)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Local Setup](#local-setup)
- [GitHub Pages Deployment](#github-pages-deployment)
- [Customization Guide](#customization-guide)
- [Tech Stack](#tech-stack)
- [Browser Support](#browser-support)
- [License](#license)

---

## Overview

**Eventify** is a production-ready, single-page marketing website for an event management platform. It is inspired by premium SaaS websites from Webflow and Framer, featuring:

- Glassmorphism effects and subtle gradient backgrounds
- Smooth scroll-triggered fade-in animations
- Animated statistics counters
- Interactive event category filtering
- Annual/monthly pricing toggle
- Validated contact form with loading state
- Lazy-loaded gallery images
- Full mobile-first responsive design
- WCAG-accessible semantic HTML

---

## Features

| Section | Details |
|---|---|
| **Navigation** | Sticky glassmorphic header, active-link highlighting, mobile hamburger with overlay |
| **Hero** | Full-viewport dark hero with animated blobs, custom SVG dashboard illustration, floating badges |
| **Services** | 6 feature cards with per-card accent colors and hover reveal top-border |
| **Events** | 6 event cards with category filter buttons and smooth show/hide transitions |
| **Statistics** | Animated counter section with eased number roll-up on scroll entry |
| **Gallery** | Responsive masonry-style grid with lazy loading and hover overlay |
| **Testimonials** | 3 testimonial cards; center card uses featured green gradient style |
| **Pricing** | 3-tier pricing with monthly/annual toggle and animated price swap |
| **Contact** | Fully validated contact form with live field feedback and success state |
| **Footer** | Logo, quick links, company links, newsletter subscription |

---

## Folder Structure

```
eventify/
├── index.html          # Main HTML (all sections)
├── style.css           # All styles (tokens, components, responsive)
├── script.js           # All JS (nav, animations, form, filter, lazy images)
├── assets/
│   ├── favicon.svg     # SVG favicon (green Eventify logo)
│   └── illustrations/  # (reserved for any custom SVG assets)
└── README.md           # This file
```

---

## Local Setup

No build tools, no dependencies, no install step required.

### Option 1 — Open directly in browser

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/eventify.git

# Navigate into the folder
cd eventify

# Open in your browser
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

### Option 2 — Serve with a local dev server (recommended)

Using Python (built into macOS/Linux):

```bash
cd eventify
python3 -m http.server 8080
# Open http://localhost:8080
```

Using Node.js (`npx serve`):

```bash
cd eventify
npx serve .
# Open the URL shown in the terminal
```

Using VS Code:
- Install the **Live Server** extension
- Right-click `index.html` → **Open with Live Server**

> **Why a server?** The Unsplash gallery images load via HTTPS URLs. A local file server avoids any mixed-content browser warnings and correctly handles relative asset paths.

---

## GitHub Pages Deployment

GitHub Pages serves static files directly — no CI pipeline or build step needed.

### Step 1 — Create a repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `eventify` (or anything you like)
3. Set visibility to **Public**
4. Click **Create repository**

### Step 2 — Push your code

```bash
cd eventify

git init
git add .
git commit -m "Initial commit — Eventify website"

git remote add origin https://github.com/YOUR_USERNAME/eventify.git
git branch -M main
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. In your repository, go to **Settings → Pages**
2. Under **Source**, select **Deploy from a branch**
3. Choose branch: `main`, folder: `/ (root)`
4. Click **Save**

### Step 4 — Access your site

GitHub will display your live URL — typically:

```
https://YOUR_USERNAME.github.io/eventify/
```

It may take 1–3 minutes for the first deploy to go live. Subsequent pushes deploy automatically within seconds.

### Step 5 — Update the Open Graph URL (optional but recommended)

In `index.html`, find this line and replace with your actual URL:

```html
<meta property="og:url" content="https://YOUR_USERNAME.github.io/eventify/" />
```

---

## Customization Guide

### Changing the accent color

All color values are defined as CSS custom properties in `style.css` under the `:root` block:

```css
:root {
  --green:        #5DAA5D;   /* Primary accent */
  --green-dark:   #3d8c3d;   /* Darker shade for gradients */
  --green-light:  #edf7ed;   /* Light background tint */
  --green-mid:    #c8e6c9;   /* Border/mid tone */
}
```

Replace these four values with your brand color to instantly re-theme the entire site.

### Changing typography

The font is loaded from Google Fonts in `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
```

To switch fonts, replace `Poppins` with any Google Font name, then update the CSS:

```css
body {
  font-family: 'YourFont', -apple-system, sans-serif;
}
```

### Updating site content

All text content lives in `index.html` and is clearly structured in semantic HTML. Key areas:

| What to change | Where in `index.html` |
|---|---|
| Brand name / logo | `.nav-logo` and `.footer-logo` |
| Hero headline & subtext | `section.hero` → `h1`, `.hero-sub` |
| Service card titles/descriptions | `section#services` → `.service-card` |
| Event titles, dates, locations | `section#events` → `.event-card` |
| Testimonial names and quotes | `section#testimonials` → `.testimonial-card` |
| Pricing plan names and prices | `section#pricing` → `.pricing-card` |
| Contact details | `section#contact` → `.contact-details` |
| Footer links | `footer` → `.footer-nav` |

### Replacing gallery images

Gallery images use [Unsplash](https://unsplash.com) URLs with `data-src` attributes for lazy loading. To use your own images:

1. Place your images in the `assets/` folder
2. Replace the `data-src` URLs in each `.gallery-item`:

```html
<img
  data-src="assets/your-photo.jpg"
  src="data:image/svg+xml,..."   <!-- tiny placeholder, keep as-is -->
  alt="Describe your image here"
  class="gallery-img lazy"
/>
```

### Updating statistics

The animated counters read from `data-target` and `data-suffix` attributes:

```html
<div class="stat-number" data-target="500" data-suffix="+">0</div>
```

Change `data-target` to any integer. Use `data-suffix` for `+`, `%`, `K`, etc.

### Adding or removing events

Duplicate or remove an `.event-card` block inside `#eventsGrid`. Set the `data-category` attribute to one of: `conference`, `music`, `workshop`, `networking` — or add a new category by adding a matching filter button:

```html
<button class="filter-btn" data-filter="your-category">Your Category</button>
```

### Connecting the contact form to a real backend

The contact form currently simulates a submission. To wire it to a real service:

**Option A — Formspree (no backend needed):**

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" ...>
```

Remove the `id="contactForm"` JS handler in `script.js` or update `initContactForm()` to use `fetch` against the Formspree endpoint.

**Option B — Custom API:**

In `script.js`, inside `initContactForm()`, replace the `await new Promise(...)` simulation block with:

```javascript
const formData = new FormData(form);
const response = await fetch('https://your-api.com/contact', {
  method: 'POST',
  body: JSON.stringify(Object.fromEntries(formData)),
  headers: { 'Content-Type': 'application/json' },
});
if (!response.ok) throw new Error('Submission failed');
```

### Adding a custom domain to GitHub Pages

1. Buy a domain from any registrar (Namecheap, Cloudflare, etc.)
2. In your DNS provider, add a `CNAME` record pointing to `YOUR_USERNAME.github.io`
3. In your GitHub repo: **Settings → Pages → Custom domain** → enter your domain
4. Enable **Enforce HTTPS**
5. Update the Open Graph URL in `index.html` accordingly

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure, accessibility, SEO |
| CSS3 | Custom properties, Grid, Flexbox, animations, responsive design |
| Vanilla JavaScript (ES6+) | Interactivity, IntersectionObserver, form validation |
| Google Fonts (Poppins) | Typography |
| Unsplash (CDN URLs) | Royalty-free gallery images |
| SVG (inline) | Icons, illustrations, favicon — zero image requests |

**Zero dependencies. Zero build tools. Zero frameworks.**

---

## Browser Support

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Mobile Safari (iOS 14+) | ✅ Full |
| Chrome Android | ✅ Full |

> `backdrop-filter` (glassmorphism) degrades gracefully in older browsers — the navbar simply renders as a solid white background.

---

## Accessibility

- Semantic HTML5 landmarks (`header`, `main`, `nav`, `section`, `footer`, `article`)
- All interactive elements are keyboard focusable with visible `:focus-visible` outlines
- `aria-label`, `aria-expanded`, `aria-pressed`, `aria-live`, `role` attributes throughout
- All images include descriptive `alt` text
- Color contrast ratio meets WCAG AA on all text/background pairings
- `prefers-reduced-motion` media query disables animations for users who prefer it
- Mobile menu traps focus correctly when open

---

## Performance

- No JavaScript frameworks or CSS libraries
- All icons are inline SVG — zero external icon requests
- Gallery images lazy-load via `IntersectionObserver`
- Google Font loaded with `preconnect` hints and `display=swap`
- CSS uses `will-change`-safe transforms and opacity for GPU-composited animations
- Scroll handlers use `{ passive: true }` to avoid blocking the main thread

---

## License

MIT License — free to use for personal and commercial projects.

---

*Made with ♥ for event creators everywhere.*
