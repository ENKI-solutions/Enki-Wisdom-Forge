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
- `/contact` — Contact form + Book a Free Call (Calendly) + "Now accepting founding clients" badge
- `/blog` — Stub page with upcoming topics placeholder

## Services Featured
1. CRM Setup & Automation (most prominent)
2. Ads & Social Media Marketing Automation
3. AI Voice Agents
4. Website Builds
5. General AI Consulting & Automations (n8n, Go High Level, Replit)

## Design System
- **Background**: `#111111` (base dark)
- **Text**: `#FAD6A5` (warm peach)
- **Accent**: `#7FFFD4` (aquamarine) — buttons, icons, highlights
- **Fonts**: Space Grotesk (headings), Inter (body)
- **Theme**: Dark mode by default (`class="dark"` on `<html>`)
- **Logo**: SVG triangle (Enki symbol) with aquamarine stroke
- No sidebar — marketing site with fixed top nav

## Visual Effects & CSS Utilities
- **`.dot-grid`**: Subtle 32px radial-gradient dot pattern applied per section
- **`.btn-glow`**: Hover effect for aquamarine CTA buttons (brightness + box-shadow glow)
- **`.btn-outline-glow`**: Hover effect for outline/secondary buttons (bg tint + border color change)
- **`.lightning-hover`**: Subtle turquoise crackle animation on hover (applied to "People" in hero heading), with spark pseudo-elements
- **Constellation component**: Unique SVG star-connection patterns per section on all pages
- **Section transitions**: No hard divider lines — soft radial gradient blobs at low opacity with heavy blur create seamless transitions between sections
- **Scroll reveal**: IntersectionObserver-based fade-in animations on all sections
- **Footer**: Gradient fade transition instead of hard border

## Architecture
- **Framework**: React + TypeScript + Vite
- **Routing**: wouter
- **Styling**: Tailwind CSS + shadcn/ui components
- **Animations**: CSS keyframes (crackle, spark-left, spark-right) + scroll-triggered reveal
- **Contact form**: Formspree placeholder (https://formspree.io/f/enkisolutions)
- **Calendly**: https://calendly.com/enkisolutions (placeholder)
- **Backend**: Express (no routes used — pure frontend marketing site)

## Key Components
- `client/src/components/nav.tsx` — Fixed top navigation with mobile drawer
- `client/src/components/footer.tsx` — Footer with gradient fade, links, contact, copyright
- `client/src/components/constellation.tsx` — Shared SVG star-connection patterns
- `client/src/pages/home.tsx` — Long-scroll home page with lightning-hover effect
- `client/src/pages/services.tsx` — Detailed services page with 5 sections + alternating layouts
- `client/src/pages/contact.tsx` — Contact form + Calendly card + founding clients badge
- `client/src/pages/blog.tsx` — Blog stub with upcoming topics

## Contact Info
- Email: benjamin.rytting@enkisolutions.net
- Website: enkisolutions.net
- Calendly: https://calendly.com/enkisolutions (placeholder — needs real link)
- Formspree: https://formspree.io/f/enkisolutions (placeholder — needs real endpoint)

## Running
- `npm run dev` — starts the development server on port 5000
