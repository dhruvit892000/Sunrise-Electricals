# Sunrise Electricals - Project Context

This file is the project memory for the Sunrise Electricals frontend. It is meant to help another AI or another machine continue work without depending on chat history.

## 1. Project Overview

- Project name: Sunrise Electricals
- Type: Angular 22 B2B electrical wholesale storefront and lead-generation frontend
- Current stack: Angular 22, TypeScript, Angular Material, Vite-based Angular build tooling, SSR support
- Package manager: npm
- Main goal: power a B2B electrical distribution website that showcases products, category pages, price lists, and quote requests for industrial and commercial buyers

## 2. Tech Stack

- Angular: ^22.1.0
- TypeScript: ~6.0.2
- RxJS: ~7.8.0
- Angular SSR: @angular/ssr
- Express: ^5.1.0
- Angular Material: @angular/material
- Vitest: ^4.0.8
- Prettier: ^3.8.1

## 3. Project Structure

```text
sunrise-electricals/
  AGENTS.md
  CLAUDE.md
  DEVELOPMENT_RULES.md
  PROJECT_CONTEXT.md
  README.md
  angular.json
  package.json
  public/
  src/
    app/
      app.routes.ts
      app.config.ts
      app.ts
      core/
        layout/
          site-shell.ts
          site-shell.html
          site-header.ts
          site-header.html
          site-footer.ts
          site-footer.html
      features/
        home/
        products/
          product-detail.ts
          product-detail.html
          products.ts
          products.html
        price-lists/
        quote/
        about/
        contact/
      shared/
        components/
          product-card.ts
          product-card.html
          quote-form.ts
          quote-form.html
        data/
          catalog.data.ts
        models/
          catalog.models.ts
        services/
          catalog.service.ts
    styles.scss
    index.html
```

## 4. Important Rule Files

These files are not part of the build, but they define coding expectations for AI assistants:

- `AGENTS.md`: project instructions for AI coding agents
- `CLAUDE.md`: Claude-specific instructions for this repo
- `DEVELOPMENT_RULES.md`: engineering and design standards for the project
- `PROJECT_CONTEXT.md`: this file, intended as persistent project memory and handoff context

## 5. Current State of the App

The app is now a functioning B2B electrical wholesale prototype rather than a default Angular starter. The current implementation includes:

- responsive site shell with skip link, mobile drawer navigation, header, footer, and routed content layout
- lazy-loaded Angular routes for Home, Products, Product Detail, Price Lists, Quote, About, and Contact
- a shared catalog model layer for products, categories, brands, stats, and pricing metadata
- a mock `CatalogService` that exposes navigation, category data, product data, price list items, and filter helpers
- product listing with live search, brand filtering, category filtering, sorting, and URL-synced query params
- product detail pages with SKU, MOQ, availability, application context, and specification blocks
- home page with hero messaging, trusted brand highlights, category-level feature cards, and lead capture CTAs
- quote request and contact form flows using Angular reactive forms and reusable shared form components
- B2B-oriented content and business messaging oriented around industrial supply, bulk procurement, and quote requests

The project is still using mock catalog data and placeholder pricing/inventory patterns. A real backend, live order system, PDF generation, and CRM integration are not yet implemented.

## 6. How to Run the Project

From the project root:

```bash
npm install
npm start
```

Or:

```bash
ng serve
```

Production build:

```bash
npm run build
```

Test command:

```bash
npm test
```

SSR run command:

```bash
npm run serve:ssr:sunrise-electricals
```

## 7. Coding Conventions Expected by the Repo

Follow the rules in `AGENTS.md`, `CLAUDE.md`, and `DEVELOPMENT_RULES.md`:

- Prefer TypeScript strict typing
- Avoid `any`; use `unknown` when needed
- Prefer standalone Angular components
- Do not explicitly set `standalone: true` because Angular v20+ defaults to it
- Do not explicitly set `OnPush` because Angular v22+ defaults to it
- Prefer signals for state management
- Prefer native Angular template control flow (`@if`, `@for`, `@switch`)
- Prefer `input()`, `output()`, and `model()` over decorator-based APIs
- Prefer `class` bindings over `ngClass`
- Prefer `style` bindings over `ngStyle`
- Use `NgOptimizedImage` for static images when applicable
- Keep accessibility in mind; aim for WCAG AA and AXE-friendly markup
- Keep components small and focused

## 8. Current App Structure by Feature

```text
src/app/
  core/
    layout/
      site-shell        -> responsive shell and mobile navigation
      site-header       -> top navigation and menu trigger
      site-footer       -> business footer with CTAs
  features/
    home               -> landing page, trust stats, category highlights, quote CTA
    products           -> product catalog with search and filters
    product-detail     -> product-specific detail page
    price-lists        -> downloadable / informational pricing pages
    quote              -> quote request form experience
    about              -> company profile and positioning
    contact            -> inquiry/contact details and form
  shared/
    components/
      product-card     -> reusable catalog item card
      quote-form       -> reusable inquiry / quote form
    data/
      catalog.data     -> site nav, stats, brands, categories, mock products
    models/
      catalog.models   -> typed catalog and business entity models
    services/
      catalog.service  -> catalog queries and filter logic
```

## 9. Business Context

The business model remains a B2B wholesale electrical distribution company, not a retail storefront.

### Business Model

- Primary customers: factories, industrial units, commercial businesses, contractors, project buyers, maintenance teams
- Sales approach: bulk supply and dealer-led wholesale procurement
- Customer value proposition: competitive pricing, trusted brands, reliable supply, bulk availability, rapid quotations
- Revenue model: margin between purchase cost and customer selling price
- Sales channels: direct B2B inquiries, quote requests, downloadable price lists, supplier-based procurement support

### Product Scope

The platform supports a wide electrode / electrical product catalog covering:

- L&T
- Siemens
- Hager
- RR Kabel
- Polycab
- Syska LED
- KEI Wires and Cables
- Crompton
- Havells
- plus additional electrical brands and product families across the market

### Product Categories

- Contactors
- Relays
- Switches
- Plug sockets
- MCBs / breakers
- Distribution boards
- Cable and wire solutions
- Lighting products
- Industrial controls
- Safety devices
- Panel accessories
- Switchgear items
- Electrical accessories and spares

### Core Website Purpose

The website is designed to act as a B2B quotation and product enquiry platform where users can:

- browse electrical products and categories
- search products by brand, category, or application
- view business hero and trust sections
- request a quote for bulk orders
- send inquiry for product availability or pricing
- review price list content and product families
- contact the sales team for industrial supply requirements

## 10. Latest Implementation Updates

### 2026-09-22

The project has moved beyond the initial starter setup and now includes the following implemented work:

- Angular shell and routing were reworked into a complete storefront layout with a mobile side menu and route-based navigation
- `Home`, `Products`, `Product Detail`, `Price Lists`, `Quote`, `About`, and `Contact` pages were added as individual feature routes
- A reusable `ProductCard` component and `QuoteForm` component were created for catalog and lead capture reuse
- A central mock data layer was implemented with electrical product catalog entries, categories, stats, and price list metadata
- Catalog search and filtering logic were implemented with brand/category selectors, sort controls, and query param synchronization
- Product detail pages were added to support SKU-level browsing, application context, and specification listing
- Quote request and contact forms were structured as modern Angular forms connected to the business flow
- The application content and messaging were adjusted to fit a wholesale electrical distribution brand rather than a generic starter template

**Changed files (2026-09-22)**

- `src/app/app.routes.ts`: Added lazy-loaded route definitions for Home, Products, Product Detail, Price Lists, Quote, About, and Contact.
- `src/app/core/layout/site-shell.html`: Implemented responsive shell markup including skip link, mobile `mat-sidenav` drawer navigation, and route outlet placement.
- `src/app/features/home/home.ts` and `home.html`: Home component wiring and template to surface hero, highlights, stats, and quote CTA.
- `src/app/features/products/products.ts` and `products.html`: Product listing with search, brand/category filters, sorting, and URL-synced query params.
- `src/app/features/products/product-detail.ts` and `product-detail.html`: Product detail page showing SKU, MOQ, availability, application, and specifications.
- `src/app/shared/data/catalog.data.ts`: Central mock catalog with `siteNav`, `catalogProducts`, `catalogCategories`, `catalogBrands`, `catalogStats`, and `catalogPriceLists`.
- `src/app/shared/services/catalog.service.ts`: `CatalogService` exposing catalog data, product/category helpers, and filter logic.
- `src/app/shared/components/product-card.ts` and `product-card.html`: Reusable product card component used across catalog and listing pages.
- `src/app/shared/components/quote-form.ts` and `quote-form.html`: Reusable quote/contact form component used on Home, Quote, and Contact pages.
- `PROJECT_CONTEXT.md`: This file was updated to reflect the current implementation and latest status.

Each listed file contains B2B-facing content and wiring; most catalog and product data are mock fixtures pending API integration.

## 11. Status Summary

Current status:

- Angular 22 frontend with Angular Material styling and responsive layout
- B2B wholesale storefront structure is implemented and wired up
- Catalog browsing, product detail, quote, contact, about, and price-list sections are in place
- Product search, filtering, and sort behavior work through mock data
- Real backend integration, live pricing logic, PDF generation, and authentication flows are still pending
- Ready for further branding, business data, and backend/API integration work

## 12. Next Suggested Tasks

1. Replace mock product data with real catalog content from the business or CMS
2. Add backend/API integration for pricing, stock, and quote submissions
3. Build real PDF or downloadable price list assets for each brand or category
4. Add validation and submission handling for quote and contact lead forms
5. Improve conversion-focused design with stronger brand identity and case studies
6. Add additional dealer / supplier / partner pages if needed
7. Expand product taxonomy and category landing pages
8. Add tests for key catalog and quote flows

## 13. Development Rules

The project now follows a dedicated development standards file:

- `DEVELOPMENT_RULES.md` defines the UI, architecture, and documentation standards for all future work.
- All future implementation must use modern, responsive, business-ready design patterns.
- Angular Material / Material-inspired UI patterns are the preferred component standard for reusable controls and layouts.
- The app must be built dynamically and responsively with premium, conversion-focused design.
- Every substantial development step must be recorded in this file in parallel with implementation.

## 14. Initial Documentation Log

### 2026-09-02

- Created `DEVELOPMENT_RULES.md` to formalize project standards.
- Added the requirement to use modern Angular Material-inspired UI patterns and responsive premium design.
- Added the rule that every development task must be documented in `PROJECT_CONTEXT.md`.
- Confirmed the project remains in starter state and is ready for business UI development.

### 2026-09-22

- Reframed the app as a B2B electrical wholesale storefront instead of a starter Angular template.
- Documented the implemented site shell, route structure, catalog system, and quote/contact flow.
- Updated the project memory to reflect the current product catalog implementation and business positioning.

This is the working memory snapshot for the Sunrise Electricals frontend as of September 22, 2026, with the current implementation and standards captured in parallel.

## 15. Business Clarification and Product Strategy

### 2026-09-02

The business model is clarified as a B2B wholesale electrical distribution business, not a retail store.

#### Business Model

- Primary customers: factories, industrial units, commercial businesses, contractors, project buyers, maintenance teams
- Sales approach: bulk supply and dealer-led wholesale procurement
- Customer value proposition: competitive pricing, trusted brands, reliable supply, bulk availability, quick quotations
- Revenue model: margin between purchase cost and customer selling price
- Sales channels: direct B2B inquiries, quote requests, downloadable price lists, supplier-based procurement support

#### Product Scope

The platform should support a wide electrical product catalog covering:

- L&T
- Siemens
- Hager
- RR Kabel
- Polycab
- Syska LED
- KEI Wires and Cables
- Crompton
- Havells
- plus additional electrical brands and product families across the market

#### Product Categories

- Contactors
- Relays
- Switches
- Plug sockets
- MCBs / breakers
- Distribution boards
- Cable and wire solutions
- Lighting products
- Industrial controls
- Safety devices
- Panel accessories
- Switchgear items
- Electrical accessories and spares

#### Core Website Purpose

The website should become a B2B quotation and product enquiry platform where users can:

- browse electrical products and categories
- search products by brand, category, or application
- view latest price list downloads by brand or category
- request a quote for bulk orders
- send inquiry for product availability or pricing
- download price list documents or PDF catalogs
- contact the sales team for industrial supply requirements

#### Required App Sections

- Home page with business hero section and trust messaging
- Product catalog page with filter/search
- Category-based browsing
- Brand catalog section
- Downloadable price list page
- Quote request form
- Inquiry / bulk order form
- Contact page
- About / company profile page
- Maybe dealer / supplier partnership page in future


## 16. UI Refresh — 2026-12-31

A first-pass visual refresh was applied to the existing B2B storefront on the `Development` branch.

### Files changed
- `src/styles.scss`: Added a consolidated visual override layer while retaining the existing page structure and component behavior.

### Design decisions
- Introduced a more contemporary industrial-business palette: deep navy for primary navigation and footer, Sunrise orange for primary actions, and cool neutral surfaces for page backgrounds and cards.
- Refined the header into a compact sticky navigation bar, corrected the logo image sizing, and improved desktop navigation and quote CTA states.
- Updated the home hero, quick-quote panel, business metrics, brand tiles, category cards, and footer with clearer hierarchy, more consistent spacing, softer borders, and restrained elevation.
- Improved responsive sizing for tablet and mobile layouts, including navigation, hero content, metrics, and category/brand grids.
- Added reduced-motion handling and retained visible keyboard focus styling.

### Scope and behavior
- This is a presentation-layer refresh. Existing Angular routes, catalog data, filters, quote forms, and navigation behavior were intentionally left unchanged.
- Angular Material is already installed and remains the component foundation; the refresh uses Material components already present rather than introducing another UI library.
- The changes have been committed directly to the `Development` branch. A local Angular production build and browser/axe verification have not been run in this environment and should be completed after pulling the branch.


### 2026-12-31 — Featured SKU card refinement

- Refined the Featured SKUs product cards in the global stylesheet to match the refreshed Sunrise visual system.
- Updated product image panels, badge placement, brand/category hierarchy, availability indicators, product title and description treatment, specification rows, SKU/MOQ blocks, and action buttons.
- Added responsive three-column desktop, two-column tablet, and single-column mobile layouts.
- Kept the existing product-card template, product data, routing, availability logic, and quote actions unchanged.


## 17. L&T Product Catalogue Pilot — 2026-12-31

### Objective
Begin replacing generic L&T mock catalogue entries with verified, identifiable products. The first pilot SKU is Lauritz Knudsen EXORA MCB BB10030C.

### Product record
- Brand shown in Sunrise catalogue: L&T
- Current manufacturer branding: Lauritz Knudsen (formerly L&T Switchgear)
- Product: EXORA MCB, 1 Pole, 240V AC, 10kA, C Curve, 3A
- Catalogue number: BB10030C
- Verified product attributes: 3A rated current, single pole, 240V AC, 10kA breaking capacity, C-curve.
- Supplier reference used for product identification: https://www.eleczo.com/lt-switchgear-exora-bb10030c-3-amp-1-pole-mcb.html
- Pricing and stock were not copied because third-party retailer values are not Sunrise's selling price or confirmed inventory.
- Product photo is intentionally left blank until a verified, usable product image is supplied; catalogue and detail views use a branded fallback instead of showing an unrelated image.

### Implementation notes
- Replaced the two generic L&T sample records with the single identified BB10030C pilot product so the L&T filter does not imply unverified L&T SKUs.
- Added a neutral "Check Availability" state for products whose inventory has not been confirmed by Sunrise.
- Changed the brand filter options to use the complete configured brand list, so brand-logo links remain valid even when a brand currently has no products.
- Made Products-page filters respond to query-parameter changes while the page is already open, including direct navigation from one brand logo to another.
- Updated filter restoration and Clear Filters so the reactive signals stay synchronized with the form controls.
- Added product-image fallbacks to both catalogue cards and product detail pages.

### Integration limitation / next step
- The repository currently contains an Angular frontend and mock CatalogService; it does not contain a product backend or supplier API credentials.
- No documented public product-search API was confirmed for the supplier references used in this pilot. Do not scrape retailer HTML from the browser or expose private API keys in Angular.
- The first milestone is a verified catalogue record using the existing product model. A live supplier feed requires a documented API/feed agreement and a server-side integration endpoint.
- Next: verify the BB10030C listing in the local app, add an approved product image, then expand the L&T catalogue using verified SKUs and supplier/manufacturer data.


## 18. Lauritz Knudsen EXORA 3P / 4P Catalogue Expansion — 2027-01-01

### Objective
Expand the existing L&T / Lauritz Knudsen switchgear pilot with verified EXORA MCB products in the requested three-pole and four-pole configurations. Product prices are not displayed; each product directs customers to Request Quote.

### Verified catalogue records
- EXORA MCB, 3 Pole (TP), 40A, 415V AC, 10kA, C Curve — catalogue number BB30400C.
- EXORA MCB, 4 Pole (FP), 40A, 415V AC, 10kA, C Curve — catalogue number BB40400C.
- Manufacturer product catalogue reference: https://smartshop.lk-ea.com/40-amp-mcb.html
- The official Lauritz Knudsen SmartShop listing identifies the 3P and 4P 40A EXORA variants and their catalogue numbers.
- The earlier 1P BB10030C pilot entry has been replaced in the active catalogue because the current product scope is 3P and 4P switchgear. No 5P product has been added because a matching manufacturer product has not been verified.
- No manufacturer MRP, retailer selling price, or unconfirmed stock status is copied into Sunrise product data. Availability remains "Check Availability".
- Product images remain blank until a suitable product image is confirmed for permitted use; the existing branded fallback is retained.

### Quote prefill behavior
- Product-card and product-detail Request Quote links now pass both SKU and product slug.
- The Quote page resolves the selected product through the existing CatalogService.
- The shared QuoteForm prepopulates category, catalogue number, product name, brand, and product specifications in the requirement message.
- Generic quote links that only pass an SKU continue to populate the SKU field.
- The existing form submission behavior is unchanged. It still shows the prototype success state and does not deliver an enquiry to email, CRM, or a backend endpoint.

### Files changed
- src/app/shared/data/catalog.data.ts
- src/app/shared/components/product-card.html
- src/app/features/products/product-detail.html
- src/app/features/quote/quote.ts
- src/app/features/quote/quote.html
- src/app/shared/components/quote-form.ts
- PROJECT_CONTEXT.md

### Integration boundary
- The catalogue remains frontend-managed data in the existing catalog.data.ts. No database or backend changes are included.
- No live scraping, browser-side third-party requests, authentication bypass, or anti-bot circumvention is implemented.
- A live supplier feed remains a separate future task requiring a supported, documented integration route.
