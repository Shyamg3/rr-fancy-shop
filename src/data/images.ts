/**
 * Image assignments for RR Fancy Shop — auto-mapped from /public/images analysis.
 * Optimized WebP variants live in /public/images/opt/
 */

const opt = (filename: string) => `/images/opt/${filename}.webp`;
const raw = (filename: string) => `/images/${filename}`;

/** Source filenames (without path) */
export const imageFiles = {
  heroStorefront: "IMG-20260604-WA0012",
  ownerCounter: "IMG-20260604-WA0004",
  welcomeInterior: "20260606_193746",
  skincare: "20260606_192409",
  perfumes: "20260606_192614",
  makeup: "20260606_194659",
  jewellery: "20260606_192733",
  toys: "20260606_192602",
  stationery: "20260606_193814",
  contactBackground: "IMG-20260604-WA0012",
} as const;

export type ImageAssignmentKey = keyof typeof imageFiles;

export type SiteImage = {
  src: string;
  fallback: string;
  alt: string;
  width?: number;
  height?: number;
};

const dimensions: Record<string, { width: number; height: number }> = {
  "20260606_192349": { width: 1600, height: 1200 },
  "20260606_192404": { width: 1600, height: 1200 },
  "20260606_192409": { width: 1600, height: 1200 },
  "20260606_192549": { width: 1600, height: 1200 },
  "20260606_192602": { width: 1600, height: 2133 },
  "20260606_192614": { width: 1600, height: 1200 },
  "20260606_192629": { width: 1600, height: 1200 },
  "20260606_192634": { width: 1600, height: 1200 },
  "20260606_192648": { width: 1600, height: 1200 },
  "20260606_192722": { width: 1600, height: 2133 },
  "20260606_192733": { width: 1600, height: 1200 },
  "20260606_192751": { width: 1600, height: 2133 },
  "20260606_193731": { width: 1600, height: 1200 },
  "20260606_193746": { width: 1600, height: 1200 },
  "20260606_193758": { width: 1600, height: 2133 },
  "20260606_193807": { width: 1600, height: 1200 },
  "20260606_193814": { width: 1600, height: 2133 },
  "20260606_193944": { width: 1600, height: 2133 },
  "20260606_194000": { width: 1600, height: 1200 },
  "20260606_194008": { width: 1600, height: 1200 },
  "20260606_194010": { width: 1600, height: 1200 },
  "20260606_194142": { width: 1600, height: 1200 },
  "20260606_194145": { width: 1600, height: 1200 },
  "20260606_194645": { width: 1600, height: 1200 },
  "20260606_194659": { width: 1600, height: 1200 },
  "20260606_194702": { width: 1600, height: 1200 },
  "IMG-20260604-WA0004": { width: 1600, height: 1200 },
  "IMG-20260604-WA0010": { width: 1200, height: 1600 },
  "IMG-20260604-WA0012": { width: 803, height: 830 },
  "IMG-20260604-WA0015": { width: 550, height: 1215 },
  "IMG-20260608-WA0184": { width: 1200, height: 1600 },
  "IMG-20260608-WA0187": { width: 1200, height: 1600 }
};

function siteImage(filename: string, alt: string): SiteImage {
  const dim = dimensions[filename] || { width: 400, height: 300 };
  return {
    src: opt(filename),
    fallback: raw(`${filename}.jpg`),
    alt,
    width: dim.width,
    height: dim.height,
  };
}

export const sectionImages = {
  hero: siteImage(
    imageFiles.heroStorefront,
    "RR Fancy Shop storefront signboard on Lawspet Main Road, Puducherry",
  ),
  aboutOwner: siteImage(
    imageFiles.ownerCounter,
    "RR Fancy Shop proprietor Mr. R. Munian at the store counter in Lawspet, Puducherry",
  ),
  welcome: siteImage(
    imageFiles.welcomeInterior,
    "Interior of RR Fancy Shop showing jewellery, toys, stationery and gift shelves",
  ),
  contact: siteImage(
    imageFiles.contactBackground,
    "RR Fancy Shop — Lawspet Main Road, Bharathi Nagar, Puducherry",
  ),
  categories: {
    skincare: siteImage(
      imageFiles.skincare,
      "Lakme, Banjara's sunscreens, face wash, rose water and skincare at RR Fancy Shop",
    ),
    perfumes: siteImage(
      imageFiles.perfumes,
      "Fogg, Envy, Eva and Bond Street perfumes and deodorants at RR Fancy Shop",
    ),
    makeup: siteImage(
      imageFiles.makeup,
      "Sugar Pop lipsticks, nail polish, foundation and makeup collection at RR Fancy Shop",
    ),
    jewellery: siteImage(
      imageFiles.jewellery,
      "Fashion jewellery necklaces, earrings and sets at RR Fancy Shop",
    ),
    toys: siteImage(
      imageFiles.toys,
      "Toy cars, teddy bears, helicopters and kids toys at RR Fancy Shop",
    ),
    stationery: siteImage(
      imageFiles.stationery,
      "Compass boxes, school kits and stationery supplies at RR Fancy Shop",
    ),
  },
} as const;

export type GalleryImage = SiteImage & {
  category: "storefront" | "interior" | "owner" | "skincare" | "perfumes" | "makeup" | "jewellery" | "toys" | "stationery";
};

function galleryImage(
  filename: string,
  alt: string,
  category: GalleryImage["category"]
 ): GalleryImage {
  return {
    ...siteImage(filename, alt),
    category,
  };
}

/** Gallery — 32 unique images categorized and sorted by priority */
export const galleryImages: GalleryImage[] = [
  // 1. Store Front
  galleryImage(
    "IMG-20260604-WA0012",
    "RR Fancy Shop storefront signboard on Lawspet Main Road, Puducherry",
    "storefront"
  ),

  // 2. Owner Images
  galleryImage(
    "IMG-20260604-WA0004",
    "RR Fancy Shop proprietor Mr. R. Munian at the store counter in Lawspet, Puducherry",
    "owner"
  ),
  galleryImage(
    "IMG-20260604-WA0010",
    "Store owner inside RR Fancy Shop aisles showing the merchandise",
    "owner"
  ),
  galleryImage(
    "IMG-20260604-WA0015",
    "RR Fancy Shop proprietor welcoming customers to the shop",
    "owner"
  ),

  // 3. Interior Photos
  galleryImage(
    "20260606_193746",
    "Interior of RR Fancy Shop showing jewellery, toys, stationery and gift shelves",
    "interior"
  ),
  galleryImage(
    "20260606_193758",
    "Store staff at the RR Fancy Shop counter serving customers",
    "interior"
  ),
  galleryImage(
    "20260606_192549",
    "Skincare, perfumes and toy cars on store shelves inside the shop",
    "interior"
  ),

  // 4. Product Categories
  // Beauty & Skincare
  galleryImage(
    "20260606_192349",
    "Lakme and Banjara's beauty products on display in the cosmetics section",
    "skincare"
  ),
  galleryImage(
    "20260606_192404",
    "Banjara's face wash and Eva deodorants shelf display",
    "skincare"
  ),
  galleryImage(
    "20260606_192409",
    "Lakme, Banjara's sunscreens, face wash, rose water and skincare at RR Fancy Shop",
    "skincare"
  ),

  // Perfumes
  galleryImage(
    "20260606_192614",
    "Fogg, Envy, Eva and Bond Street perfumes and deodorants at RR Fancy Shop",
    "perfumes"
  ),
  galleryImage(
    "20260606_192648",
    "Eva deodorants, toys and Banjara's henna products shelf",
    "perfumes"
  ),
  galleryImage(
    "20260606_194702",
    "Sugar Pop lipsticks, nail polish and Eva body sprays",
    "perfumes"
  ),

  // Makeup
  galleryImage(
    "20260606_194659",
    "Sugar Pop lipsticks, nail polish, foundation and makeup collection at RR Fancy Shop",
    "makeup"
  ),
  galleryImage(
    "20260606_193731",
    "Sugar Pop nail polish and Blue Heaven foundation display",
    "makeup"
  ),
  galleryImage(
    "20260606_193807",
    "Dazzler lipsticks and Womaniya foundation collection",
    "makeup"
  ),
  galleryImage(
    "20260606_193944",
    "MARS eyeliner and MILAP makeup fixer display",
    "makeup"
  ),
  galleryImage(
    "20260606_194000",
    "Sugar Pop foundation, Milap fixer and Sheetal palettes",
    "makeup"
  ),
  galleryImage(
    "20260606_194008",
    "Lipsticks, primers and school kits on counter",
    "makeup"
  ),
  galleryImage(
    "20260606_194010",
    "MARS makeup, Dazzler lipsticks and jewellery wall",
    "makeup"
  ),
  galleryImage(
    "20260606_194142",
    "Huda Beauty matte liquid lipstick display",
    "makeup"
  ),
  galleryImage(
    "20260606_194145",
    "Matte liquid lipsticks and makeup products",
    "makeup"
  ),
  galleryImage(
    "20260606_194645",
    "Zovi and Blue Heaven foundation with nail polish stand",
    "makeup"
  ),

  // Jewellery
  galleryImage(
    "20260606_192722",
    "Necklaces and jewellery sets on display grid",
    "jewellery"
  ),
  galleryImage(
    "20260606_192733",
    "Fashion jewellery necklaces, earrings and sets at RR Fancy Shop",
    "jewellery"
  ),

  // Toys
  galleryImage(
    "20260606_192602",
    "Toy cars, teddy bears, helicopters and kids toys at RR Fancy Shop",
    "toys"
  ),
  galleryImage(
    "20260606_192629",
    "Teddy bears, board games and gift articles",
    "toys"
  ),
  galleryImage(
    "20260606_192634",
    "Gift boxes, teddy bears and household essentials",
    "toys"
  ),

  // Stationery
  galleryImage(
    "IMG-20260608-WA0184",
    "DOMS pens, Groove erasers and jewellery accessories",
    "stationery"
  ),
  galleryImage(
    "IMG-20260608-WA0187",
    "School kits, pens and notebooks stationery shelf",
    "stationery"
  ),
  galleryImage(
    "20260606_192751",
    "DOMS pens, notebooks and school stationery",
    "stationery"
  ),
  galleryImage(
    "20260606_193814",
    "Compass boxes, school kits and stationery supplies at RR Fancy Shop",
    "stationery"
  ),
];

export const usedImageFilenames = new Set(Object.values(imageFiles));
