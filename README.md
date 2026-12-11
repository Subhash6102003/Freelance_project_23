# Scale With Huzaif — AI Content Game Plan & Marketing Agency Platform

Full-stack freelance web platform built for **Huzaif Khan** (`@scalewithhuzaif`), combining a multi-page Warm Editorial agency website, live Instagram Reels proof vault, and an AI-powered Personalized Content Game Plan lead-generation engine.

## Features
- **Multi-Page Agency Website**: Home (`/`), Services (`/services`), Reels & Proof Vault (`/reels`), and About (`/about`).
- **Live Instagram Reels Showcase**: 12 real `@scalewithhuzaif` Reels with Views/Likes/Comments and a click-to-open pop-up player modal.
- **3-Step AI Content Game Plan Generator**: Collects business context, current & target revenue tiers, bottlenecks, and contact info, then generates a tailored strategic roadmap on-screen and via formatted HTML email.
- **Hidden Agency Lead Portal (`/admin`)**: Password-protected dashboard to filter, search, inspect, update lead status, preview formatted emails, and export CSV for Google Sheets (plus optional live `GOOGLE_SHEETS_WEBHOOK_URL` sync).

## Quick Start
```bash
npm install
cp .env.example .env
npm test
npm start
```
