# Cavon Marketplace

A responsive, zero-dependency digital code and script marketplace website inspired by CodeCanyon. Built with semantic HTML5, Vanilla CSS, and modular JavaScript.

## Features

- **CodeCanyon-Inspired Discovery UI:** Dark ecosystem header, sticky category bar with mega-dropdown menus, hero search with inline category selector, instant autocomplete suggestions, and floating featured showcase mosaic.
- **Browse & Filter Catalog:** Left filter sidebar (collapsible drawer on mobile) supporting category counts, price presets and custom min/max range, rating filter, technology stack tags, sort dropdown, active filter chips, and **Grid / classic horizontal List view** toggle.
- **12 Marketplace Items:** Covers PHP Scripts, WordPress, Mobile Apps, JavaScript, HTML5, Plugins & AI, and CSS — featuring 6 custom-generated studio product covers in `assets/` and 6 bespoke HTML/CSS miniature UI showcase cards.
- **Item Detail Modal & Purchase Rail:** Breadcrumbs, license switcher (**Regular** vs. **Extended License**), optional **12-month support extension**, dynamic pricing, metadata table, and tabs for Details, Reviews (live review submission), Comments (Q&A form), and Changelog.
- **Live Preview Frame:** Fullscreen preview modal with **Desktop / Tablet / Mobile** viewport toggles and quick-buy action.
- **Shopping Cart, Wishlist & Demo Checkout:** Slide-over drawers persisted in `localStorage`, promo code support (`CAVON20` for 20% off), and simulated checkout generating sample purchase codes.
- **Multi-Currency Switcher:** Live conversion across `USD ($)`, `EUR (€)`, `GBP (£)`, and `SAR`.
- **Auth & Author Onboarding:** Sign In / Register modal and Become an Author application flow (client-side demo).
- **Mobile Friendly:** Tested down to `390px` phone width with zero horizontal overflow, hamburger navigation drawer, and slide-over filter sidebar.

## Run Locally

No build step or package manager required. Serve the directory with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Project Structure

- `index.html` — Semantic page structure, SEO metadata, modals, and drawers
- `styles.css` — Design system tokens, responsive layout, Grid/List cards, and modal/drawer styles
- `app.js` — Catalog data, filtering, search, currency conversion, cart/wishlist persistence, and interactive flows
- `assets/` — High-resolution product cover images (`nexacrm.jpg`, `shopflow.jpg`, `ai-chatbot.jpg`, `wp-booking.jpg`, `formcraft.jpg`, `dinesync.jpg`)
