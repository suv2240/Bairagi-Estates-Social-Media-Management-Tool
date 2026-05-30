# Bairagi Estates — Social Media Management Hub

## Setup Steps

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.local` and fill in your API keys:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
OPENAI_API_KEY=your_openai_api_key
```

### 3. Set up Supabase database
- Go to Supabase dashboard → SQL Editor
- Run the contents of `supabase-schema.sql`

### 4. Set up Clerk
- Go to clerk.com → Create application
- Add allowed redirect URLs: `http://localhost:3000`

### 5. Run locally
```bash
npm run dev
```

### 6. Deploy to Vercel
```bash
npx vercel --prod
```
Add all environment variables in Vercel dashboard under Settings → Environment Variables.

## Features
- Dashboard with real-time metrics
- Content Library with filters and repost
- Post Scheduler with calendar view and auto-repost rules
- AI Studio (OpenAI powered captions, hashtags, scripts)
- Lead CRM with full pipeline (New → Site Visit → Token → Registered)
- Analytics with platform breakdown and content ROI
- Platform Connections manager
- Clerk admin-only authentication
