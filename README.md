# Cloudinary SaaS

A full-stack media management and transformation web application built with **Next.js 16**, **Cloudinary**, **Prisma 7 (PostgreSQL)**, **Clerk**, **TanStack Query**, and **daisyUI 5**.

Upload and automatically compress videos with hover previews, or transform images into popular social media aspect ratios and custom dimensions with AI-powered smart cropping.

---

## Features

- **Video Showcase (`/`)**
  - Displays all uploaded videos fetched via TanStack Query and Axios.
  - Hover over any video card to auto-play a Cloudinary preview clip (`e_preview`, with automatic cropped MP4 fallback).
  - Shows video duration, upload timestamp, original vs. compressed file sizes, and compression percentage.
  - One-click download of the optimized full-resolution MP4.
- **Video Upload (`/video-upload`)** *(Authenticated)*
  - Upload videos up to **70 MB** with client-side MIME type and size validation.
  - Real-time upload progress tracking (`0%–100%`) via Axios `onUploadProgress`, followed by Cloudinary compression (`quality: "auto"`, `fetch_format: "mp4"`).
  - Persists video metadata (`title`, `description`, `publicId`, `originalSize`, `compressedSize`, `duration`) to PostgreSQL via Prisma.
  - Automatically invalidates the TanStack Query `["videos"]` cache and redirects to `/`.
- **Social Media Image Creator (`/social-share`)** *(Authenticated)*
  - Upload an image to Cloudinary with live upload progress.
  - Resize and crop to popular social presets:
    - Instagram Square (`1:1`), Portrait (`4:5`), Story / TikTok (`9:16`)
    - Twitter / X Post (`16:9`) & Header (`3:1`)
    - Facebook Cover (`205:78`), YouTube Thumbnail (`16:9`), LinkedIn Banner (`4:1`)
    - **Custom Size** (`50–4000px` with automatic aspect ratio calculation)
  - Choose crop focus gravity: **Smart AI Auto-Focus** (`auto`), **Focus on Faces** (`face`), or **Center Crop** (`center`).
  - Live Cloudinary preview (`CldImage`) and full-resolution download (`getCldImageUrl` + Axios Blob download).
- **Authentication & Layout**
  - Protected routes powered by **Clerk** (`/sign-in`, `/sign-up`, `clerkMiddleware` in `proxy.ts`, and server-side `auth.protect()`).
  - Responsive **daisyUI** sidebar drawer (`AppSidebar`) shared across app routes while keeping auth pages clean.
  - Light/dark theme toggle switching between daisyUI's **lemonade** (light) and **forest** (dark) themes.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js `16.4.6` (App Router, Turbopack, Cache Components), React `19.3.0`, TypeScript `5` |
| Styling & UI | Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), daisyUI `5.8.2`, `lucide-react` |
| Data Fetching | TanStack Query `5` (`@tanstack/react-query` + DevTools), Axios |
| Media & AI Transforms | Cloudinary Node SDK (`cloudinary`), `next-cloudinary` |
| Database & ORM | PostgreSQL, Prisma ORM `7` (`@prisma/client`, `@prisma/adapter-pg`, `pg`) |
| Authentication | Clerk (`@clerk/nextjs` `v7`) |
| Utilities | `dayjs`, `filesize` |

---

## Project Structure

```text
cloudinary-saas/
├── app/
│   ├── (app)/
│   │   ├── layout.tsx                  # App shell with responsive AppSidebar
│   │   ├── page.tsx                    # Home page (/) — uploaded video showcase
│   │   ├── social-share/page.tsx       # Protected Social Media Image Creator
│   │   └── video-upload/page.tsx       # Protected Video Upload page
│   ├── (auth)/
│   │   ├── sign-in/[[...sign-in]]/     # Clerk Sign-In route
│   │   └── sign-up/[[...sign-up]]/     # Clerk Sign-Up route
│   ├── api/
│   │   ├── image-upload/route.ts       # POST: Upload image buffer to Cloudinary
│   │   ├── video/route.ts              # GET: Fetch uploaded videos from PostgreSQL
│   │   └── video-upload/route.ts       # POST: Upload & compress video + save to DB
│   ├── generated/prisma/               # Generated Prisma 7 client (gitignored)
│   ├── globals.css                     # Tailwind v4 + daisyUI theme configuration
│   └── layout.tsx                      # Root layout (ClerkProvider + QueryProvider)
├── components/
│   ├── home/HomeClient.tsx             # Video grid, loading skeletons, download handler
│   ├── layout/AppSidebar.tsx           # Responsive daisyUI sidebar & top navbar
│   ├── providers/QueryProvider.tsx     # TanStack Query client provider + DevTools
│   ├── social-share/SocialShareClient.tsx
│   ├── theme/Theme.tsx                 # Lemonade / Forest icon theme toggle
│   ├── video/VideoCard.tsx             # Hover-to-play preview card & stats
│   └── video-upload/VideoUploadClient.tsx
├── lib/
│   └── prisma.ts                       # Singleton PrismaClient with PrismaPg adapter
├── prisma/
│   ├── migrations/                     # PostgreSQL migration history
│   └── schema.prisma                   # Prisma 7 schema (Video model)
├── next.config.ts                      # Next.js config (Turbopack, 75 MB proxy body limit)
├── prisma7.config.ts                   # Prisma 7 CLI configuration
└── proxy.ts                            # Clerk middleware matcher
```

---

## Routes & API Endpoints

### Pages

| Route | Auth Required | Description |
| --- | --- | --- |
| `/` | No | Video gallery with hover previews, compression metrics, and downloads |
| `/social-share` | Yes | Upload, resize/crop, preview, and download images for social media |
| `/video-upload` | Yes | Upload and compress videos up to 70 MB |
| `/sign-in` | No | Clerk sign-in page |
| `/sign-up` | No | Clerk sign-up page |

### API Routes

| Method | Endpoint | Auth Required | Description |
| --- | --- | --- | --- |
| `GET` | `/api/video` | No | Returns all videos ordered by `createdAt` descending |
| `POST` | `/api/video-upload` | Yes | Accepts `multipart/form-data` (`file`, `title`, `description`), uploads to Cloudinary (`cloudinary-saas-videos`), and stores metadata in PostgreSQL |
| `POST` | `/api/image-upload` | Yes | Accepts `multipart/form-data` (`file`), uploads to Cloudinary (`cloudinary-saas`), and returns `{ publicId }` |

---

## Database Schema

Defined in `prisma/schema.prisma`:

```prisma
model Video {
  id             String   @id @default(cuid())
  title          String
  description    String?
  publicId       String
  originalSize   Int
  compressedSize String
  duration       Float
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
}
```

---

## Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/

# PostgreSQL Database
DATABASE_URL="postgresql://user:password@localhost:5432/cloudinary_saas?schema=public"

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## Getting Started

### Prerequisites

- **Node.js 22+** (required by `next-cloudinary` v7 / Next.js 16)
- A **PostgreSQL** database
- A **Cloudinary** account
- A **Clerk** application

### Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
   *(This also runs `prisma generate` via the `postinstall` script.)*

2. **Configure environment variables:**
   Add your Clerk, PostgreSQL, and Cloudinary credentials to `.env` as shown above.

3. **Run database migrations & generate Prisma Client:**
   ```bash
   npx prisma migrate deploy --config prisma7.config.ts
   npx prisma generate --config prisma7.config.ts
   ```
   For local development migrations:
   ```bash
   npx prisma migrate dev --config prisma7.config.ts
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server (Turbopack) |
| `npm run build` | Build the production bundle |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint across the project |
| `npm run postinstall` | Generate the Prisma Client into `app/generated/prisma` |

---

## Configuration Notes

- **Large Video Uploads:** Because `proxy.ts` runs Clerk middleware across API routes, `experimental.proxyClientMaxBodySize` is set to `"75mb"` in `next.config.ts` so videos up to 70 MB are not truncated by Next.js 16's default 10 MB proxy buffer limit.
- **Prisma 7 Driver Adapter:** Prisma Client is generated into `app/generated/prisma` and instantiated as a singleton in `lib/prisma.ts` using `@prisma/adapter-pg` and `pg`.
