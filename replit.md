# Enki Solutions — AI Consulting Website

## Overview
Multi-page marketing website for Enki Solutions, an AI consulting business owned by Benjamin Rytting. The site serves two purposes: (1) attract and convert small business clients in trades industries, and (2) serve as a live demonstration of what the business can build for clients.

## Brand Identity
- **Name origin**: Enki = Sumerian god of creation and wisdom
- **Philosophy**: AI built on creativity and wisdom, serving humans rather than replacing them
- **Target audience**: Small business owners in trades (contractors, plumbers, construction, cement, etc.)
- **Tone**: Confident but warm, plain-spoken, purposeful

## Pages
- `/` — Home: Hero, pain points, philosophy/about, services overview, fourth-wall moment, social proof, FAQ, final CTA
- `/services` — Full service detail page with 5 service sections
- `/contact` — Contact form + Book a Free Call (Calendly)
- `/blog` — Stub page with upcoming topics placeholder

## Services Featured
1. CRM Setup & Automation (most prominent)
2. Ads & Social Media Marketing Automation
3. AI Voice Agents
4. Website Builds
5. General AI Consulting & Automations (n8n, Go High Level, Replit)

## Design System
- **Background**: `#111111` (dark) / `#0d0d0d` (alternate sections)
- **Text**: `#f5f0e8` (warm beige)
- **Accent**: `#0066ff` (electric blue) — used sparingly on buttons, icons, highlights
- **Fonts**: Space Grotesk (headings), Inter (body)
- **Theme**: Dark mode by default (`class="dark"` on `<html>`)
- No sidebar — this is a marketing site with a fixed top nav

## Architecture
- **Framework**: React + TypeScript + Vite
- **Routing**: wouter
- **Styling**: Tailwind CSS + shadcn/ui components
- **Animations**: Scroll-triggered reveal via IntersectionObserver (custom hook)
- **Contact form**: Formspree placeholder (https://formspree.io/f/enkisolutions)
- **Calendly**: https://calendly.com/enkisolutions (placeholder)
- **Backend**: Express (no routes used — pure frontend marketing site)

## Key Components
- `client/src/components/nav.tsx` — Fixed top navigation with mobile drawer
- `client/src/components/footer.tsx` — Footer with links, contact, copyright
- `client/src/pages/home.tsx` — Long-scroll home page
- `client/src/pages/services.tsx` — Detailed services page with 5 sections
- `client/src/pages/contact.tsx` — Contact form + Calendly card
- `client/src/pages/blog.tsx` — Blog stub

## Contact Info (Placeholders)
- Email: hello@enkisolutions.net
- Website: enkisolutions.net
- Calendly: https://calendly.com/enkisolutions

## Running
- `npm run dev` — starts the development server on port 5000
