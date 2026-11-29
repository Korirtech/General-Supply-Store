# Trading and General Supplies Limited

Production-oriented Next.js storefront and procurement platform for a Kenyan general supplies company.

## Status

This repository contains a responsive public storefront, catalogue preview, quotation flow, procurement portal, order tracking, customer account, and administration shell. The Supabase schema is included as an initial migration. Payment, authentication, document upload, notification and PDF workflows require environment configuration and provider credentials before going live.

## Tech stack

- Next.js App Router and React
- TypeScript
- Tailwind CSS 4
- Supabase PostgreSQL and Authentication
- Lucide icons
- M-Pesa Daraja integration architecture

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Configure Supabase through the environment variables in `.env.example`. Apply the migration in `supabase/migrations/` to a Supabase project. The public catalogue is currently a clearly identified development preview; production catalogue data must be entered through approved CMS or admin workflows.

## Supabase

```bash
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```

The migration defines profiles, roles, business accounts, addresses, catalogue entities, inventory movements, orders, payments, quotations, support tickets and audit logs. Row Level Security is enabled for customer-owned records. Staff policies must be reviewed and added for each administrative role before permitting staff access.

## Payments

Never expose Daraja secrets or the Supabase service-role key in frontend code. Configure sandbox credentials first, create the STK Push request only on a server route, verify and reconcile callback data, and add an idempotency and audit trail. An order must be marked paid only after a verified callback.

## Public routes

- `/` Home
- `/products` Catalogue
- `/services` Services
- `/procurement` Institutional procurement
- `/quotation` Quotation request
- `/track` Order tracking
- `/account` Customer account
- `/cart` Shopping cart
- `/admin` Administration shell
- `/about`, `/contact`, `/privacy`, `/terms`, `/returns`

## Quality checklist

- Run `npm run lint`
- Run `npm run build`
- Test authentication and role permissions
- Test server-side price and stock validation
- Test Daraja callbacks in sandbox
- Test file upload restrictions
- Test mobile layouts
- Test CSV/PDF exports and notifications
- Review legal policies before publication

## API and deployment

See [API.md](API.md) for server route boundaries and callback safety. See [.env.example](.env.example) for environment names. Deploy with HTTPS and server-side secrets managed by the hosting provider.

## Company placeholders

Official telephone number, email address, premises details, logo, delivery charges and delivery periods must be confirmed before production. The application does not publish unverified certifications, government registrations or awards.
