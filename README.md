# FixLab Renovations Website

A modern, mobile-first portfolio website for FixLab Renovations — a New Zealand painting business.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Images:** next/image with lazy loading
- **Hosting:** Vercel

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with fonts and metadata
│   ├── page.tsx        # Main page (Hero, Portfolio, Footer)
│   └── globals.css     # Global styles and CSS variables
├── components/
│   └── PortfolioCarousel.tsx  # Swipeable image gallery
├── lib/
│   ├── config.ts       # Site configuration (contact, social links)
│   └── portfolio.ts    # Portfolio image data
├── public/
│   └── images/
│       ├── fixlab-logo.jpg
│       └── portfolio/  # Portfolio images (34 images)
└── README.md
```

## Managing Portfolio Images

### Adding New Images

1. Place the image file in `/public/images/portfolio/`
2. Open `lib/portfolio.ts`
3. Add the filename to the `portfolioFilenames` array:

```typescript
const portfolioFilenames = [
  // ... existing images
  "your-new-image.jpg",
];
```

### Removing Images

1. Remove the filename from the `portfolioFilenames` array in `lib/portfolio.ts`
2. Optionally delete the file from `/public/images/portfolio/`

### Adding Titles/Descriptions

Modify the portfolio item in `lib/portfolio.ts`:

```typescript
export const portfolioItems: PortfolioItem[] = [
  {
    src: "/images/portfolio/example.jpg",
    alt: "Description for accessibility",
    title: "Project Title",           // Optional
    description: "Project details",   // Optional
  },
  // ...
];
```

## Updating Contact & Social Links

Edit `lib/config.ts`:

```typescript
export const siteConfig = {
  contact: {
    email: "your-email@example.com",
    phone: "+64XXXXXXXXX",
  },
  social: {
    instagram: "https://instagram.com/your-handle",
  },
  // ...
};
```

## Customizing Colors

Brand colors are defined as CSS variables in `app/globals.css`:

```css
:root {
  --color-primary: #1a1a1a;
  --color-accent: #c9a66b;      /* Gold/copper accent */
  --color-background: #0f0f0f;
  --color-foreground: #f5f5f5;
  /* ... */
}
```

## Deployment on Vercel

### Option 1: Git Integration (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import the repository on [Vercel](https://vercel.com/new)
3. Vercel will auto-detect Next.js and configure the build

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Environment Variables

No environment variables are required for basic deployment.

## Features

- **Mobile-first design** — Optimized for touch devices
- **Swipeable gallery** — Framer Motion drag gestures
- **Keyboard navigation** — Arrow keys supported
- **Infinite loop** — Seamless carousel navigation
- **Lazy loading** — Images load on demand
- **Accessible** — ARIA labels, focus states, semantic HTML
- **Fast** — Optimized images, minimal JavaScript

## License

© 2024 FixLab Renovations. All rights reserved.
