// Portfolio items configuration
// Images are auto-discovered from /public/images/portfolio/
// Add titles and descriptions as needed

export interface PortfolioItem {
  src: string;
  alt: string;
  title?: string;
  description?: string;
}

// Portfolio image filenames - easily extensible
// To add new images: place them in /public/images/portfolio/ and add filename here
const portfolioFilenames = [
  "07e0f945-b4c6-42e3-a7fb-848b622a207d.jpg",
  "084451e3-1757-4497-bcee-0b988bfc2fef.jpg",
  "15e0709d-d80b-48aa-a976-b31900929aaf.jpg",
  "17f380fb-29a0-40ba-aa17-01036aa9eeab.jpg",
  "262777fd-1e92-4270-942a-3e4c2fa7c394.jpg",
  "4114a4a8-873c-4cb1-97f4-449839d5593e.jpg",
  "43c94376-0771-40c4-b84c-9784fd113eef.jpg",
  "5bbbd956-8e8f-4d07-8dbb-fa2a331d97f3.jpg",
  "5bf742ca-c7da-4cd7-ae83-dc60995223f9.jpg",
  "5eeadabd-1014-445e-80f3-065a302f3de0.jpg",
  "5f50e9a9-1eea-4b16-bdb1-e8e1fce9a8da.jpg",
  "63aac3ac-4919-4b12-b7f6-f6ff3fc103f3.jpg",
  "64bab4a0-313c-4d27-95ee-9f8393ead5e7.jpg",
  "69f0c3e8-76f3-4bfc-91f0-4aba70ff97ac.jpg",
  "6b583c87-9189-4187-88bc-6eaa6e2bf564.jpg",
  "77187a6d-f7fd-44b8-87b4-8c3580b44ddb.jpg",
  "792c8a81-3ae1-4d5d-bb04-eddc2b5e2e31.jpg",
  "83718c3b-d574-4f69-80f7-9a46b0f0e4b6.jpg",
  "92507a86-aaa2-44b8-ae85-db1f9ac8680c.jpg",
  "aa875272-e9be-407a-ac60-24d6a3d04193.jpg",
  "af027e31-bd4f-4350-ad32-3ebf84c595df.jpg",
  "b01c0085-163c-4180-a6de-c4ae6d28c056.jpg",
  "b163e98f-6a00-4986-9732-8db016e6505a.jpg",
  "b3f2896b-67ea-49af-8f80-5c6fa7be027d.jpg",
  "be3e2862-d04e-429c-9213-82b40b2b0f45.jpg",
  "bfc18863-cf28-46a1-b1cc-20b4f8ee865a (1).jpg",
  "bfc18863-cf28-46a1-b1cc-20b4f8ee865a.jpg",
  "c78caa0d-4f81-4168-8d0e-8a1f5ea3153d.jpg",
  "d908d31b-6d9a-4cef-86d7-96ac9be92b91.jpg",
  "dcd23f89-1784-4e80-aaf4-4d72294a1be7.jpg",
  "e06b1be0-d5f7-4cb1-b42f-ef8699253555.jpg",
  "eebecdbf-3216-4ed1-ac19-e3eda7f3bdfa.jpg",
  "f6cfd233-211e-4587-ae46-add76ea90f91.jpg",
  "f8af7fe0-a13d-4940-a1d8-89a7d5504d8d.jpg",
];

// Generate portfolio items from filenames
export const portfolioItems: PortfolioItem[] = portfolioFilenames.map(
  (filename, index) => ({
    src: `/images/portfolio/${filename}`,
    alt: `FixLab painting project ${index + 1}`,
  })
);

// Helper to get total count
export const portfolioCount = portfolioItems.length;
