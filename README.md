# dofurs — Single Page Website

A production-ready, Apple-inspired landing page for **dofurs** built with Next.js, TypeScript, Tailwind CSS, and App Router.

## 1) Project setup instructions

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Environment variables

Copy `.env.example` to `.env.local` and replace placeholders:

```bash
cp .env.example .env.local
```

- `NEXT_PUBLIC_BOOKING_FORM_URL`
- `NEXT_PUBLIC_PROVIDER_FORM_URL`

## 2) Tailwind config

Tailwind is configured in `tailwind.config.ts` with:
- Content paths for `app/` and `components/`
- Brand-neutral color extensions
- Soft shadow token
- Lightweight `fadeUp` animation

## 3) Component structure

```text
/app/page.tsx
/components/
  Hero.tsx
  Services.tsx
  HowItWorks.tsx
  BookingForm.tsx
  ProviderForm.tsx
  Footer.tsx
  FadeInSection.tsx
  ui/Button.tsx
```

## 4) Page assembly

`app/page.tsx` composes sections in this order:
1. Hero
2. Services
3. How It Works
4. Booking Form
5. Provider Form
6. Footer

## 5) Connect real Google Form entry IDs

Each form currently uses placeholder mappings like:

```ts
'entry.1111111111': formState.fullName
```

To replace with real IDs:
1. Open your Google Form.
2. Click **Send** → **Link** and copy the prefilled form URL (or inspect network requests on submit).
3. Identify each `entry.<number>` field.
4. Replace placeholder entry keys inside:
   - `components/BookingForm.tsx`
   - `components/ProviderForm.tsx`
5. Replace placeholder URLs with real form endpoints via `.env.local`.

> Note: Native Google Form file upload usually requires Google-authenticated flows. The provider file input is intentionally a placeholder so you can later move upload handling to your own backend/API.

## 6) Suggestions for future scalability

- Move form submission to `/app/api/*` route handlers for validation, anti-spam checks, and retries.
- Introduce shared design tokens (`tailwind.config.ts`) for a multi-page design system.
- Add analytics events for conversion tracking per section CTA.
- Add Zod + server-side validation for robust form schemas.
- Split sections into route groups when expanding into a SaaS dashboard.

## 7) Stock image notes

- Current background and section images use Unsplash-hosted stock photos intended as placeholders.
- For production, replace URLs with your own optimized CDN assets for better control and long-term stability.

## 8) Test locally (step-by-step)

If you're starting fresh:

```bash
git clone https://github.com/himansurout96/dofurs.git
cd dofurs
git fetch --all --prune
git checkout -b codex/build-production-ready-single-page-website --track origin/codex/build-production-ready-single-page-website
cp .env.example .env.local
npm install
npm run dev
```

Then open `http://localhost:3000`.

If `git checkout ...` says branch not found, list available branches and pick the latest one:

```bash
git branch -a
```

Useful local verification commands:

```bash
npm run lint
npm run build
```
