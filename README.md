# MLSC

Website for **My London Skin Clinic**: skin, dental, health and longevity clinics in Dubai (DIFC, Jumeirah Beach Hotel, Dubai Hills Mall) and on Harley Street, London.

A static site of 128 HTML pages (127 English + an Arabic home page) with no build step. Open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify, Vercel).

## Structure
- `index.html`: home page (hero video, treatments, doctors, clinic, stories, FAQ)
- `treatments.html`: every treatment, by category and A–Z, with search
- one page per treatment, team member, clinic, blog post and policy (for example `profhilo-skin-boosters.html`)
- `assets/site.css`, `assets/site.js`: shared styles and motion for the inner pages
- `assets/fonts/`: self-hosted fonts. Boska (Fontshare, ITF Free Font License) and Inter (SIL Open Font License).
- `assets/logo.png`, `assets/logo_light.png`, `assets/favicon.png`

## Notes before launch
- "Book" buttons point to the booking form at `contact-us.html#book` (sends by WhatsApp or email). Connect a live booking system there if the clinic has one.
- The clinic should confirm the before/after captions and the opening hours.

## v6 (December 2026)
- **Images and video are now hosted in this repo** (`assets/img/`, 486 WebP files, about 25 MB; `assets/video/hero_loop.mp4`, 3.4 MB). Nothing loads from mylondonskinclinic.ae any more, except four press-article PDFs on the doctors' pages.
- **Hero video**: a 14-second loop cut from the clinic's 59-second film (76 MB), with a warm grade, plus a poster image.
- **Warm grade on all clinic photos.** Before/after photos, logos and badges are left untouched.
- **"At a glance" facts bar** on 14 treatment pages (treatment time, downtime, results, sessions). Every figure is taken from that page's own text. No prices are shown.
- **Page transitions** (soft fade between pages) and a **mobile booking bar** (Book + WhatsApp) on every page.
- **Home page**: scroll-fill statement, team section (black-and-white portraits that turn to colour on hover), live Doctify ratings for the two founders, and a V.I.P. concierge card in place of the privileges list.
- **Booking form** on `contact-us.html#book`: it opens WhatsApp (or email) with the request filled in. Nothing is stored on the site.
- **Arabic home page** (`index-ar.html`, right-to-left) with an EN | ع switch in the header. The Arabic copy needs review by a native-speaking professional before launch. Treatment pages are still English only.
- New files: `assets/v6.css`, `assets/v6.js`.

## Still to do before launch
- A clean vector (SVG) logo from the clinic. The top of "MY" is clipped in the current logo file.
- Confirm the opening hours: the contact page says 8:00–22:00, the rest of the site says 9:00–22:00.
- Confirm the before/after captions and patient consent for every patient photo and video.
