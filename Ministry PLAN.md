# Revelation Christ Ministries Full Launch Build Plan

## Summary
Build a production-ready, mobile-first Next.js platform for Revelation Christ Ministries in `C:\Users\Muti\Desktop\Ministry`, using the client spec and Brand Bible as the source of truth. The repo is currently empty except for Git metadata, with `origin` linked to `https://github.com/dreeydesigns/Ministries.git`.

The first build will be a full launch foundation, not just a prototype: polished public pages, Sanity-powered content management, Supabase user/account support, payment-provider scaffolding for Stripe, PayPal, and M-Pesa, SEO, accessibility, analytics hooks, and deploy-ready Vercel configuration.

## Key Implementation Changes
- Bootstrap with `npx create-next-app@latest` using App Router, TypeScript, Tailwind CSS, ESLint, `src/`, and npm because `pnpm` is not installed locally.
- Initialize shadcn/ui non-interactively with Radix primitives, then add needed UI primitives: button, card, dialog, sheet, dropdown-menu, tabs, accordion, form, input, textarea, select, badge, toast/sonner, calendar, separator, skeleton.
- Implement RCM design tokens exactly from the Brand Bible: Covenant Navy `#0B1F4A`, Sacred Gold `#C9A84C` as the only action color, Parchment White `#FAF8F2`, Spirit Blue `#4A8FBD` only for live/prayer states, Playfair Display for display/scripture, Inter for body, Courier New for donation amounts/dates.
- Build the public route set:
  `/`, `/books`, `/books/[slug]`, `/listen`, `/listen/[slug]`, `/watch`, `/watch/[slug]`, `/music`, `/devotional`, `/devotional/[date]`, `/live`, `/events`, `/events/[slug]`, `/give`, `/partner`, `/about`, `/contact`, `/search`, `/account`, `/privacy`, `/terms`, `/donation-policy`.
- Use Server Components and ISR for content pages. Client components are reserved for navigation menus, filters, media players, auth widgets, donation steps, share buttons, and interactive forms.
- Build global layout pieces: sticky desktop header, mobile bottom nav with Home/Devotion/Media/Events/Give, footer, site search entry, live indicator, graceful “not live” state, and contextual non-intrusive giving prompts.
- Build core content components: hero banner, resource card gallery, book reader shell, audio player with playback speed/resume UI, video embed shell, devotional article layout, event card/list/calendar view, share toolbar, newsletter/WhatsApp signup block, partner impact section.
- Use Framer Motion only for subtle fades/page-entry transitions under 700ms. No autoplay media, donation popups, countdown timers, guilt-based copy, fake metrics, or gated “free” resources.

## Public Interfaces, Data, And Integrations
- Sanity hosted CMS is the locked content system. Add schemas for:
  `book`, `chapter`, `audio`, `video`, `music`, `devotional`, `devotionalSeries`, `event`, `campaign`, `testimonial`, `partner`, `newsPost`, `siteSettings`, `navigationMenu`, `homepageSection`.
- Sanity editorial requirements: draft/review/publish workflow, scheduled publishing, role separation, SEO fields, social preview fields, alt text required for images, scripture translation field, and settings for live stream URL, backup stream URL, live state, homepage order, and donation campaigns.
- Supabase is used for auth and relational user data: optional email/Google login, account page, saved resources, donation history display, event RSVPs, prayer/testimony submissions, and donor profile preferences.
- Donation flow is exactly three steps: Gift Selection → Donor Details → Payment. No account required. Optional account creation remains unchecked by default.
- Stripe integration uses Checkout Sessions or embedded Checkout/Payment Element backed by Checkout Sessions for cards, wallets, and recurring giving. All Stripe operations and webhook verification are server-side.
- PayPal integration is scaffolded as a provider adapter with server-side order creation/capture and webhook handling.
- M-Pesa uses direct Safaricom Daraja STK Push, server-side only, with KES selected automatically for Kenya or manually from the currency selector.
- Donation currencies: USD, GBP, KES, EUR, CAD. Receipts avoid tax-deductible language until ministry registration details are provided.
- Email provider: Resend by default for donation receipts, devotional subscriptions, event confirmations, and contact/prayer acknowledgements.
- Media delivery: Sanity for structured metadata, Cloudinary for images/downloadable media assets, YouTube embeds as primary video/live provider, backup stream URL in settings. JWPlayer remains a later optional upgrade.
- Search: implement site-wide search over Sanity content with type filters for books, audio, video, devotionals, music, events, and articles. Include no-results recommendations.
- SEO: generate metadata per route, Open Graph images, canonical URLs, sitemap, robots config, structured data for Article, VideoObject, Event, and BreadcrumbList.

## Test Plan
- Run `npm run lint`, `npm run typecheck`, and `npm run build`.
- Add focused tests for donation step validation, provider adapter selection, Sanity query mapping, search filtering, and share URL generation.
- Browser-verify desktop and mobile layouts: home, devotional, book detail/reader, media detail, live page, event detail, donation flow, search, account gate, contact/prayer forms.
- Accessibility checks: keyboard navigation, visible focus states, semantic landmarks, labels/errors on forms, color contrast, alt text fallbacks, no color-only status indicators.
- Payment checks in sandbox/test mode: Stripe one-time, Stripe recurring, PayPal provider handoff, M-Pesa STK pending/success/failure states, webhook idempotency, thank-you page, receipt email trigger.
- CMS checks: create draft content, preview it, publish it, verify ISR refresh, verify scheduled devotional behavior, verify missing media/alt text validation.
- Performance checks: image sizing, lazy media embeds, lightweight devotional pages, no layout shift in cards/nav, mobile bottom nav safe-area behavior, live page fallback when stream is unavailable.

## Assumptions And Defaults
- Build scope is full launch foundation.
- CMS is Sanity hosted.
- Payments are scaffolded for real providers with environment placeholders until credentials are supplied.
- Deployment target is Vercel with separate preview/staging and production environments.
- Package manager is npm because local Node `v24.14.0` and npm `11.9.0` are available, while `pnpm` is not installed.
- English launches first; architecture uses `next-intl` and locale-aware content fields for future Swahili, French, Portuguese, and Spanish.
- Mock scripture/content should use public-domain KJV unless the ministry supplies a preferred licensed translation. Every scripture entry stores its translation.
- Legal/tax receipts stay generic until RCM provides registered entity details, tax exemption status, privacy policy language, and donor compliance requirements.
- Admin content management lives in Sanity Studio rather than a custom `/admin` dashboard. The app may include a lightweight authenticated `/account` portal for users and donors.
