# SB Dev Technologies website

Company website for [SB Dev Technologies](https://sbdevtechnologies.com): custom web and mobile app development.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui-style components
- [Motion](https://motion.dev) (formerly Framer Motion) for animation, respects "reduce motion"
- React Hook Form + Zod for the contact form
- [Resend](https://resend.com) to email contact form messages

## Node version

Use **Node.js 26 (LTS)**, set in `.nvmrc`. Anything from Node 20.9 up works.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Production

```bash
npm run build
npm start
```

Set these environment variables in your hosting settings (never commit them):

| Variable | What it is |
| --- | --- |
| `RESEND_API_KEY` | Resend API key for the contact form |
| `CONTACT_TO_EMAIL` | Where enquiries are delivered, e.g. `ceo@sbdevtechnologies.com` |
| `CONTACT_FROM_EMAIL` | Sender on a Resend-verified domain, e.g. `SB Dev Technologies <hello@sbdevtechnologies.com>` |
| `NEXT_PUBLIC_SITE_URL` | `https://sbdevtechnologies.com` |

Without the Resend values the form shows a friendly "email us directly" message instead of failing.

## Where to edit content

- Company details, nav, social links: `src/lib/site.ts`
- Page sections: `src/components/sections/*`
- Case studies: `src/components/sections/work.tsx` (client names are left out on purpose until each client agrees)
- Colours and effects: `src/app/globals.css`

## Logo

- Mark: `public/logo-mark.svg` (also `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `public/icon-192.png`, `public/logo-512.png`)
- Full logo on dark: `public/logo.svg`
- In the site: `Logo` and `LogoLockup` in `src/components/icons.tsx`

## SEO

Included: page title and description, canonical URL, Open Graph and Twitter share images, `robots.txt`, `sitemap.xml`, web manifest, and schema.org structured data (Organization, ProfessionalService with services, WebSite, FAQPage) in `src/lib/seo.ts`.

After the site is live:

1. Add the site to [Google Search Console](https://search.google.com/search-console), put the verification code in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, and submit `https://sbdevtechnologies.com/sitemap.xml`.
2. Do the same in Bing Webmaster Tools.
3. Create a Google Business Profile and a LinkedIn company page, then add the LinkedIn link in `src/lib/site.ts`.
