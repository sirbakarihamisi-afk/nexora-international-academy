# Nexora International Academy Setup

## 1. Environment Variables

Create `.env` from `.env.example` and fill in your real Supabase project values:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Do not commit or share `.env`.

## 2. Supabase Database

Open Supabase, go to SQL Editor, and run:

```txt
supabase/applications_schema.sql
```

This creates the `applications` table and Row Level Security policies.

## 3. Admin User

In Supabase, open Authentication > Users and create the admin account.

The `/login` page now uses Supabase Auth only. There is no local password fallback.

## 4. Local Development

```bash
npm install
npm run dev
```

## 5. Production Build

```bash
npm run build
```

Deploy the project with the same environment variables configured in your hosting provider.
