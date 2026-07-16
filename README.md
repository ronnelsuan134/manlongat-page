# Dr. M Manlongat — Static One-Page Website Concept

A private, conversion-focused redesign concept for Dr. M Manlongat Derma Aesthetic Wellness Clinic.

## Stack

- Semantic HTML5
- Tailwind CSS through the CDN
- Local CSS for shadcn-inspired component tokens and Magic UI-inspired motion effects
- Vanilla JavaScript only
- No React, Next.js, Vite, shadcn/ui package, Magic UI package, npm install, or build process

This follows **Option 2**: a true static website that can be opened directly in a browser.

## Files

- `index.html` — complete one-page concept
- `business-data.js` — centralized business details, services, links, and public image URLs
- `assets/styles.css` — design system, responsive layout, components, and CSS effects
- `assets/site.js` — data hydration, mobile menu, image fallback, and reveal observer
- `assets/dr-m-manlongat-logo.png` — supplied logo, upscaled for cleaner display
- `SOURCE_NOTES.md` — verified public details, conflicts, and publication checklist
- `proposal-email.md` — ready-to-edit outreach email

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Internet requirements

An internet connection is required for:

- Tailwind CSS CDN
- Google Fonts
- the clinic photos currently loaded from its public Wix site
- Facebook, Maps, and source-site links

The local stylesheet contains the full core layout and visual system, so the page remains readable when Tailwind CDN is unavailable.

## Important

- This is a private sales prototype, not the official clinic website.
- Current schedules, branches, services, prices, treatment claims, and contact details must be confirmed before publication.
- The page does not collect patient data and does not include a booking form.
- Do not add before-and-after patient images without written approval and appropriate consent.
