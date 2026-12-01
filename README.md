# Aurora Preschool

A responsive, buildless preschool website with an original illustrated hero, SVG icon system, playful hover effects, native dialogs, accessible day tabs, FAQs, and a browser-local visit enquiry flow.

## Run locally

```sh
python3 -m http.server 4173
```

Open http://localhost:4173. No dependencies or build step required.

## Publish

GitHub Pages: deploy the `main` branch from `/ (root)`.
Requested domain: `preschool.zedqhub.com`.
DNS: CNAME `preschool` to `anoopvalsan.github.io`, DNS only in Cloudflare. Add the custom domain in repository Settings > Pages, wait for validation, and enable Enforce HTTPS when available.

## Content readiness

The brand and design are complete. Age groups, program activities, and the example daily rhythm are illustrative and marked accordingly. Confirm these with the school before replacing the notes. No location, staff credentials, school history, or testimonials have been fabricated.

The visit form validates entries and creates a copyable/downloadable enquiry locally. It does not send email, store personal data, or book visits. Add the school's verified contact details and a real form endpoint to enable delivery, then update the privacy copy.

## Assets

- `assets/hero.jpg`: original artwork made using the built-in image generation tool. Prompt is in `ASSETS.md`.
- `assets/creative-play.jpg`: Unsplash image, https://images.unsplash.com/photo-1587654780291-39c9404d746b
- Fonts: Fredoka and Nunito Sans from Google Fonts.
- SVG icons and rainbow mark: authored for this site.

## Accessibility

Responsive layout, visible keyboard focus, skip link, native modal focus management, keyboard day tabs, labelled fields, reduced-motion support. No analytics or tracking cookies.
