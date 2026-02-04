# CineHub - Modern Movie Exploration Platform

CineHub is a high-performance movie discovery application built with Next.js 15. It integrates the TMDB API to provide real-time data on trending, top-rated, and genre-specific movies with a premium dark-mode interface.

Live URL: [https://cine-hub-virid.vercel.app](https://cine-hub-virid.vercel.app)

## Features

- Dynamic Hero Section: Displays currently playing trending movies.
- Advanced Search: Real-time, debounced search for finding movies in the TMDB database.
- Genre Explorer: Browse movies by categories with full pagination and sorting support.
- Recently Viewed: Persistent local tracking of visited movies with real-time UI updates.
- Watch Later: Personalized watchlist system accessible from movie cards and detail pages.
- Responsive Design: Optimized for mobile, tablet, and desktop views.
- Performance: Utilizes Server Components, Suspense, and Skeleton loaders.

## Technical Overview

- Data Fetching: Hybrid approach using Server Components for core content and client-side Axios for interactive features.
- Local Persistence: Browser localStorage is used for "Recently Viewed" and "Watch Later" lists.
- State Syncing: Custom browser event system ensures instant UI updates across the application without page reloads.
- Styling: Built with Tailwind CSS v4 and shadcn/ui.

## Local Setup Guide

### 1. Prerequisites

- Node.js 20+
- TMDB API Key from [themoviedb.org](https://www.themoviedb.org/documentation/api)

### 2. Installation

```bash
git clone https://github.com/monishatBaishnab/fAPtwqQl.git
cd fAPtwqQl
yarn install
```

### 3. Environment Variables

Create a .env file in the root directory:

```env
# TMDB API base URL
NEXT_PUBLIC_TMDB_BASE_URL="https://api.themoviedb.org/3"

# TMDB V3 API Key
NEXT_PUBLIC_TMDB_API_KEY="your_api_key_here"

# TMDB Image base URL
NEXT_PUBLIC_TMDB_IMAGE_URL="https://image.tmdb.org/t/p"
```

### 4. Running Locally

```bash
yarn dev
```

## Tech Stack

- Framework: Next.js 15 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS v4
- UI Components: shadcn/ui & Radix UI
- Icons: Lucide React
- HTTP Client: Axios
- Desktop animations: Framer Motion
