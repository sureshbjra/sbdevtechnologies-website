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
