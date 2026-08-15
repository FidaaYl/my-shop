# My Shop

A full-stack e-commerce platform built with **Next.js 15**, **Tailwind CSS v4**, and **Supabase**. Features product browsing, user authentication, form validation, and a modern responsive UI.

## Tech Stack

- **Framework** — [Next.js](https://nextjs.org) 15 (App Router, Turbopack)
- **Styling** — Tailwind CSS v4 + tailwind-merge
- **Database & Auth** — [Supabase](https://supabase.com) (PostgreSQL + Auth)
- **Forms** — React Hook Form + Zod validation
- **UI** — React Icons, Lottie animations, Parallax tilt effects
- **Notifications** — Sonner toast library

## Features

- 🛍️ Product catalog with browsing and filtering
- 🔐 User authentication via Supabase
- 📋 Form handling with React Hook Form + Zod schema validation
- 🎨 Modern responsive design with Tailwind CSS v4
- ✨ Micro-interactions with Lottie and parallax effects
- 🌗 Dark/light theme support via next-themes

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project

### Installation

```bash
# Clone the repo
git clone https://github.com/FidaaYl/my-shop.git
cd my-shop

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your Supabase URL and anon key

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
my-shop/
├── app/                 # Next.js App Router pages
├── components/          # Reusable UI components
├── contexts/            # React context providers
├── lib/                 # Utility functions & Supabase client
├── providers/           # App-level providers
├── public/              # Static assets
└── tailwind.config.js   # Tailwind configuration
```

## License

This project is for personal/educational use.
