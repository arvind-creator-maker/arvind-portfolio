# Arvind Rathor — Personal Portfolio

A minimal, bold personal portfolio site built with Next.js, Tailwind CSS, and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push this repo to GitHub (or connect your Git provider in Vercel).
2. Import the project in [Vercel](https://vercel.com).
3. Deploy. No extra config needed for Next.js.

## Customize

- **Content:** Edit placeholder copy in `app/page.tsx`, `app/about/page.tsx`, and `app/projects/page.tsx`.
- **Newsletter:** The form in `components/NewsletterSignupForm.tsx` is UI-only. Connect it to ConvertKit, Buttondown, Beehiiv, Mailchimp, or a custom API when ready.
- **Colors:** Accent color is set in `tailwind.config.ts` and `app/globals.css` (`--color-accent`).
