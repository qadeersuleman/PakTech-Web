# PakTech Systems — Next.js Agency Website

A premium, responsive software-agency website inspired by the supplied PakTech Systems brand direction.

## Stack
- Next.js 16.5.1 (App Router)
- React 19.3.1
- TypeScript
- Motion for React 15.0.1 (`motion/react`)
- Bootstrap 5.3.9
- Lucide React 1.88.0 icons
- Custom responsive CSS

Versions checked against current package/release listings on 8 December 2026. The project intentionally excludes `node_modules`.

## Requirements
- Node.js 20.9+ (use a current LTS release)
- npm

## Install and run
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```bash
npm run build
npm run start
```

## Included
- Animated responsive home page
- Animated hero, floating cards, rotating orbit, scroll reveal and scroll progress
- About, services, portfolio filters, process, team and contact sections
- Brand kit page at `/brand`
- SVG logo variants in `public/logos`
- Responsive mobile navigation
- Reduced-motion accessibility support
- Dummy contact form UI (does not send or store messages)
- Editable dummy data in `src/content/site.ts`

## Customize first
1. Update email, phone, WhatsApp, location and company description in `src/content/site.ts`.
2. Replace demo portfolio entries with real projects. Keep concepts labelled as demos until they are actual client work.
3. Replace placeholder team profiles with confirmed members and roles.
4. Connect the contact form in `src/components/HomePage.tsx` to a backend or email provider.
5. Add real social links, privacy policy, terms, analytics and SEO/social preview image before launch.
6. Confirm company name, domain and trademark availability before public launch.

## Brand tokens
- Forest `#064E3B`
- Emerald `#059669`
- Lime `#A3E635`
- Ivory `#F5F7F2`
- Deep `#0B1F1A`
- Tagline: **Innovate. Build. Grow.**

## Motion
Animations use Motion for React:
```tsx
import { motion } from "motion/react";
```
No animation library is loaded from a CDN. Dependencies install locally with npm.

## Notes
- `node_modules` is not included in this ZIP.
- This archive contains source files and static assets only.
- No database, authentication, API or email delivery is configured yet.
