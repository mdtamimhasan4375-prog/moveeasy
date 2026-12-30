# MoveEasy — Dhaka Moving & Packing Service

A complete, realistic moving-and-packing service website for Dhaka, Bangladesh, built as a static HTML/CSS/JS project ready for GitHub Pages. Original fictional brand; all prices, reviews and crew profiles are realistic editorial content for the brand.

## Pages

- `index.html` — hero with instant quote entry, stats, featured services, how-it-works, reviews, service-area checker
- `services.html` — all 22 services with search, category filter and price/rating sort
- `service.html?id=…` — service detail with inclusions, reviews and booking panel
- `movers.html` — 10 crew profiles with search/sort, favourites and request-by-name
- `booking.html` — 4-step booking wizard (move details → date & slot → add-ons → your details) with live flat-rate summary
- `checkout.html` — promo codes (MOVE10, STUDENT15, FAMILY5), bKash / Nagad / card / cash-after-service, booking confirmation
- `plans.html` — 3 packages plus a live price calculator (home size, areas, floor/lift, packing level, add-ons)
- `areas.html` — 20 Dhaka neighbourhoods with coverage checker
- `about.html`, `contact.html`, `faq.html`, `blog.html`, `article.html?id=…`, `404.html`
- `login.html`, `signup.html`, `forgot.html`, `dashboard.html`

## Systems (front-end, localStorage)

- Accounts: signup/login/logout/password reset. Passwords are stored only as a salted SHA-256 hash in the browser; sessions persist across reloads and the header reflects login state.
- Bookings: wizard + checkout save bookings per account; the dashboard supports reschedule, cancel, mark-complete, star rating with review, and CSV export.
- Favourites for services and crew members, contact messages, theme preference and booking drafts all persist in localStorage.
- Form validation with inline errors and toast notifications throughout; every button and link is functional.
- Dark/light theme toggle, phone-responsive layout, sticky header with click-to-call number and quote CTA.

## Design

Warm cream background, deep teal and coral-orange accents, rounded cards and a dotted-route motif. Friendly bold typography, flat-rate pricing cards and reviews placed beside the quote flow, following current moving-industry UI patterns.

## Images

Real photography from Pexels under the Pexels License, downloaded locally into `images/` (no hotlinking). Every file, subject, photo ID and source URL is listed in `images/SOURCES.md`, including three honestly noted subject substitutions (piano, post-move cleaning, senior move).

## Run locally

Open `index.html` in a browser, or serve the folder with any static server, e.g. `python3 -m http.server`.
