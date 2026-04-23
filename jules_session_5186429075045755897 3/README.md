# AI Email Bots SaaS

A complete multi-tenant SaaS application that allows users to create, connect, and customize automated AI email bots.

## Tech Stack
- **Frontend**: Next.js 15 (App Router), React, Tailwind CSS, Lucide Icons, Framer Motion
- **Backend**: Supabase (PostgreSQL, Auth, RLS)
- **AI Engine**: OpenAI API

## Features
- **Multi-Tenant User Management**: Secure isolation of configurations and logs per user via Supabase Row Level Security.
- **Connection Management**: Connect email accounts via mock OAuth integration.
- **Bot Customization Wizard**: Define Bot personas, system prompts, tones, business knowledge, and trigger conditions.
- **Webhook Integration**: Ready to receive inbound parses from email providers and trigger OpenAI function calls.

## Getting Started

### 1. Environment Variables
Create a `.env.local` file in the root directory and add the following keys:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key
```

### 2. Database Setup
Navigate to the `supabase/` folder and execute `schema.sql` in your Supabase project's SQL Editor to create the necessary tables and Row Level Security (RLS) policies.

### 3. Running the Development Server
Install dependencies and start the local server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard) with your browser to see the Dashboard UI in action.

## Project Structure

- `src/app/api/oauth/route.ts`: Handles the initial OAuth connection request.
- `src/app/api/oauth/callback/route.ts`: Handles the OAuth callback and stores credentials.
- `src/app/api/webhook/email/route.ts`: Endpoint for receiving inbound emails and processing them with OpenAI.
- `src/app/dashboard/`: Contains the main application UI, including connections and bot configuration pages.
- `supabase/schema.sql`: Contains the complete database structure.
