# dofurs — Single Page Website

A production-ready landing page for **dofurs** built with Next.js, TypeScript, Tailwind CSS, and App Router.

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Brand and visual theme updates

- Added a warm, logo-driven palette (amber/caramel tones) in `tailwind.config.ts`.
- Updated global background, separators, and button styles to match the brand colors.
- Added reusable logo and themed decorative background assets:
  - `public/dofurs-wordmark.svg`
  - `public/dofurs-pattern.svg`

## Embedded Google Forms

The website now embeds your two live forms directly via `<iframe>`:

- Booking form:
  `https://docs.google.com/forms/d/e/1FAIpQLSenGg1wIlXDjsvRtFhStnMYTetVRXcB6zz-cz60Aa7nwSjXUw/viewform`
- Provider form:
  `https://docs.google.com/forms/d/e/1FAIpQLScV2Ew_Bdo5ijIL-wYFeQn4Mf_em2U3UCX1QSWRAEh88bYcxA/viewform`

These URLs are configurable through:

- `NEXT_PUBLIC_BOOKING_FORM_URL`
- `NEXT_PUBLIC_PROVIDER_FORM_URL`

## Local testing checklist

```bash
npm run lint
npm run build
```

If you are working from a fresh clone and need the latest branch:

```bash
git fetch --all --prune
git branch -a
```
