# 🎬 Dohaflix — Premium Movie Discovery

A mobile-first, ultra-smooth movie discovery web app built with Next.js 15+, TypeScript, Tailwind CSS, and shadcn/ui. Designed to feel like a native iOS entertainment app, ready for Capacitor/WKWebView wrapping.

![Dohaflix](https://image.tmdb.org/t/p/original/placeholder.jpg)

## ✨ Features

- **🏠 Home** — Featured hero carousel, trending, popular, top-rated, upcoming, and now playing movies
- **🔍 Search** — Instant debounced search with recent search history (localStorage)
- **🎬 Movie Details** — Full movie info with backdrop, poster, cast, trailers (YouTube), similar movies, and recommendations
- **🎭 Genres** — Browse all TMDB genres with sorting options (popularity, rating, newest)
- **❤️ Favorites** — Save favorites locally (no database required)
- **📱 Mobile-First** — iPhone safe-area support, bottom navigation, tap animations
- **🎨 Dark Cinematic Theme** — Deep black with warm amber accents, glass effects, smooth gradients
- **⚡ Performance** — Server-side fetching, Next.js cache/revalidate, lazy images, Suspense boundaries
- **🔒 Secure** — TMDB API key never exposed to client (server routes + server components)

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15+ (App Router) | Framework & SSR |
| TypeScript (strict) | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| Framer Motion | Animations |
| Lucide React | Icons |
| TMDB API | Movie data |
| localStorage | Favorites & recent searches |

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Home page
│   ├── search/page.tsx          # Search page
│   ├── movie/[id]/page.tsx      # Movie details
│   ├── genres/page.tsx          # Genres browser
│   ├── favorites/page.tsx       # Saved favorites
│   ├── api/tmdb/               # API proxy routes
│   │   ├── search/route.ts
│   │   ├── discover/route.ts
│   │   └── genres/route.ts
│   ├── layout.tsx               # Root layout
│   ├── loading.tsx              # Global loading
│   ├── error.tsx                # Global error
│   ├── not-found.tsx            # 404 page
│   └── globals.css              # Theme & utilities
├── components/
│   ├── layout/
│   │   ├── BottomNav.tsx        # Bottom navigation
│   │   └── AppHeader.tsx        # Sticky header
│   ├── movie/
│   │   ├── MovieCard.tsx        # Movie poster card
│   │   ├── MovieCarousel.tsx    # Horizontal scroll section
│   │   ├── MovieGrid.tsx        # Grid layout
│   │   ├── MovieHero.tsx        # Detail page hero
│   │   ├── FeaturedHero.tsx     # Home page hero banner
│   │   ├── CastList.tsx         # Cast carousel
│   │   ├── TrailerSection.tsx   # Video carousel + modal
│   │   ├── FavoriteButton.tsx   # Heart toggle
│   │   ├── RatingBadge.tsx      # Star rating
│   │   └── Skeletons.tsx        # Loading skeletons
│   ├── search/
│   │   ├── SearchInput.tsx      # Debounced input
│   │   └── RecentSearches.tsx   # Search history
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── tmdb.ts                  # TMDB service layer
│   ├── local-storage.ts         # LocalStorage helpers
│   └── utils.ts                 # Utility functions
├── hooks/
│   ├── useFavorites.ts          # Favorites state
│   └── useRecentSearches.ts     # Search history state
└── types/
    └── tmdb.ts                  # TypeScript definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Setup

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd dohaflix
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` and add your TMDB API key:
   ```
   TMDB_API_KEY=your_tmdb_api_key_here
   NEXT_PUBLIC_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📱 Capacitor iOS Wrapping (Future)

This app is structured for easy Capacitor conversion:

1. **Install Capacitor**
   ```bash
   npm install @capacitor/core @capacitor/ios
   npx cap init Dohaflix com.dohaflix.app --web-dir=out
   ```

2. **Configure Next.js for static export** (add to `next.config.ts`):
   ```ts
   output: 'export',
   ```

3. **Build and sync**
   ```bash
   npm run build
   npx cap add ios
   npx cap sync
   npx cap open ios
   ```

4. The app already includes:
   - iPhone safe-area CSS (`env(safe-area-inset-*)`)
   - `viewport-fit: cover`
   - Standalone PWA manifest
   - No-scrollbar styling
   - Native-feeling bottom navigation
   - Tap feedback animations
   - Dark theme optimized for OLED

## 🔑 TMDB API

This app uses [The Movie Database (TMDB)](https://www.themoviedb.org/) API. Get a free API key at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api).

The API key is **never exposed to the client**. All API calls either:
- Use server components (direct fetch)
- Go through `/api/tmdb/*` proxy routes

## 📄 License

This project uses the TMDB API but is not endorsed or certified by TMDB.

---

Built with ❤️ using Next.js, TypeScript, and TMDB API.
