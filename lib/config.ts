// Site configuration - centralized settings for easy updates

export const siteConfig = {
  name: "FixLab",
  tagline: "Premium painting & finishing — New Zealand",
  description: "FixLab Renovations - Interior & Exterior Painting, Residential & Commercial. Quality Workmanship Guaranteed.",
  
  // Contact information
  contact: {
    email: "Fixlabed@gmail.com",
    phone: "+642041839199",
  },
  
  // Social links (add as needed)
  social: {
    instagram: "", // Add Instagram URL when available
  },
  
  // Logo configuration
  logo: {
    src: "/images/fixlab-logo.jpg",
    alt: "FixLab Renovations Logo",
  },
  
  // Portfolio images directory
  portfolioDir: "/images/portfolio",
} as const;

export type SiteConfig = typeof siteConfig;
