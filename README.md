# Pixel Perfect - Merchant Transaction Review Dashboard

A modern merchant dashboard for reviewing and managing payment transactions with risk analysis. Built with Next.js, shadcn/ui, and Clerk authentication.

## Features

- Clerk-powered authentication (Sign In / Sign Up)
- Transaction Risk Analysis table with risk scores and status
- Transaction Review panel with detailed info and action buttons (Refund, Approve, Ignore)
- Stat cards showing Pending Review, Flagged Risk, Radar Warnings, and Approved counts
- Beautiful dark sidebar with navigation
- Fully responsive design using shadcn/ui components
- Demo data for development/testing

## Getting Started

### 1. Install Dependencies

```bash
cd pixel-perfect
npm install
```

### 2. Set Up Clerk

1. Go to [https://dashboard.clerk.com](https://dashboard.clerk.com) and create a new application
2. Copy your **Publishable Key** and **Secret Key**
3. Update `.env.local` with your keys:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### 4. Sign In

- Visit the landing page and click "Sign In"
- Create an account or sign in with Clerk
- You'll be redirected to the Transaction Review Dashboard

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** (Card, Badge, Table, Button, Avatar, etc.)
- **Clerk** (Authentication)
- **Lucide React** (Icons)
