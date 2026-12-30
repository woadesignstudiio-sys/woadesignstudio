# WoA Studio Architectures — Official Website

**WoA (World of Architecture) Studio Architectures** — *Driven by passion, designed with art & built with craft.*  
Official web application for WoA Studio Architectures (Palakkad, Kerala), showcasing architectural, structural, interior fitout, turnkey construction, and project management services alongside an interactive 3D daylight study.

## About WoA Studio Architectures

WoA (World of Architecture) Studio Architectures provides complete end-to-end solutions for residential, commercial, and corporate construction projects. From concept to completion, our young and energetic team works closely with contractors, specialist vendors, and construction stakeholders to turn every client vision into reality with art and craft.

- **Founder**: Shafeek Jamal
- **Location**: Second Floor, Kottayil Building, Opposite Palghat Poly Clinic Hospital, Kalmanadapam, Palakkad, Kerala 678013
- **Phone / WhatsApp**: `+91 7012795966`
- **Email**: `woadesignstudiio@gmail.com`

## Key Features & Sections

- **Editorial Preloader & Navigation** ([`Preloader.tsx`](src/components/Preloader.tsx), [`Header.tsx`](src/components/Header.tsx)) — Branded loading screen with progress indicator, WoA Studio logo, responsive navigation, and quick consultation modal.
- **Architectural Hero** ([`HeroSection.tsx`](src/components/HeroSection.tsx)) — Layered 2D architectural breakout with scroll-linked expansion and parallax typography.
- **Services Showcase** ([`PlatformSection.tsx`](src/components/PlatformSection.tsx)) — Interactive showcase for **Design Services**, **Construction**, **Interior Fitouts**, and **Project Management**.
- **Featured Projects & Aperture Transition** ([`ProjectsSection.tsx`](src/components/ProjectsSection.tsx)) — Scroll-driven `BUILT WITH CRAFT` aperture transition into a stacked 4-project portfolio with detailed project specification modals ([`Modals.tsx`](src/components/Modals.tsx)).
- **Studio Philosophy & Pillars** ([`StatementSection.tsx`](src/components/StatementSection.tsx), [`ReasonsSection.tsx`](src/components/ReasonsSection.tsx)) — Brand statement and four core execution pillars (*Concept to Completion*, *Designed with Art & Craft*, *Contractor & Vendor Mastery*, *Supervision & Project Controls*).
- **Architectural & Interior Journal** ([`BlogsSection.tsx`](src/components/BlogsSection.tsx)) — Editorial blog section featuring *10 Colour Combinations for Bedroom Wall & Ceiling Paints* with interactive palette previews and full article reader modal.
- **Google Reviews Carousel** ([`ReviewsSection.tsx`](src/components/ReviewsSection.tsx)) — Responsive review carousel (1 card on mobile, 3 on desktop) linked directly to the studio's Google Business Profile.
- **Interactive 3D Sun Study** ([`SunStudy3DSection.tsx`](src/components/SunStudy3DSection.tsx), [`SunStudyCanvas.tsx`](src/components/SunStudyCanvas.tsx)) — Lazy-loaded Three.js architectural massing study simulating wireframe-to-solid construction and daylight-to-night progression (`05:30` to `21:44`) for Palakkad (`10.78° N, 76.65° E`), with reduced-motion controls and a static WebGL fallback.
- **Direct Consultation Form & Floating WhatsApp** ([`AppointmentSection.tsx`](src/components/AppointmentSection.tsx), [`WhatsAppFloat.tsx`](src/components/WhatsAppFloat.tsx)) — Fast AJAX enquiry forwarding to `woadesignstudiio@gmail.com` with toast notification, plus a floating WhatsApp action (`+91 7012795966`).
- **SEO & Local Business Schema** ([`index.html`](index.html), [`robots.txt`](public/robots.txt), [`sitemap.xml`](public/sitemap.xml)) — Complete Open Graph, geo meta tags, and `ArchitectureFirm` / `LocalBusiness` JSON-LD structured data.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`Space Grotesk` & `Space Mono`)
- **3D Engine**: Three.js (lazy-loaded, capped DPR, offscreen render suspension)
- **Icons**: Lucide React

## Project Structure

```text
├── public/
│   ├── assets/          # Brand logos, favicons, and architectural photography
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/      # Modular page sections, 3D canvas, and modals
│   ├── config/
│   │   └── siteConfig.ts # Centralized copy, services, projects, blogs, reviews & contacts
│   ├── hooks/
│   │   └── useScrollProgress.ts # Scroll progress, damping, in-view & reduced-motion hooks
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Centralized Content Configuration

All firm details, services, projects, blog articles, review slots, coordinates, and contact links can be edited in [`src/config/siteConfig.ts`](src/config/siteConfig.ts).

## Local Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```
