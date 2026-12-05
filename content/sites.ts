// Websites Akhil designed and built at Alchemy since Feb 2026.
// TODO(Akhil): confirm clients are happy for staging (*.vercel.app) links to be public.

export type Site = {
  name: string;
  url: string;
  what: string;
  how: string;
  shot?: string; // home-page screenshot
  hidden?: boolean; // kept for the record and the numbers, not shown on the site
  migrated?: boolean;
  staging?: boolean;
};

export const sites: Site[] = [
  {
    name: "The Curve",
    url: "https://the-curve-coral.vercel.app/",
    what: "Luxury residences in Kolkata, with a 3D tower",
    how: "3D tower built with AI, Next.js on Vercel, staging",
    shot: "/sites/thecurve.jpg",
    staging: true,
  },
  {
    name: "HarborTech",
    url: "https://www.harbortech.ae/",
    what: "Port and terminal technology, UAE",
    how: "Next.js, live",
    shot: "/sites/harbortech.jpg",
  },
  {
    name: "Authentic8",
    url: "https://www.authentic8.tech/",
    what: "Product authentication with NFC and QR",
    how: "Designed with AI, built in Next.js",
    shot: "/sites/authentic8.jpg",
  },
  {
    name: "Alchemy",
    url: "https://www.alchemytech.ca/",
    what: "My own company's website",
    how: "Moved off Webflow, self-hosted on cPanel",
    shot: "/sites/alchemy.jpg",
    migrated: true,
  },
  {
    name: "FAHM",
    url: "https://fahm.co.in/",
    what: "Industrial valves",
    how: "Moved off Webflow to self-hosted Next.js",
    shot: "/sites/fahm.jpg",
    migrated: true,
  },
  {
    name: "Pro Engineering",
    url: "https://pro-engineering-ten.vercel.app/",
    what: "Replacement parts for steel mills",
    how: "Next.js on Vercel, staging",
    shot: "/sites/proeng.jpg",
    staging: true,
  },
  {
    name: "Decent (DHS)",
    url: "https://dhs-hazel.vercel.app/home-1",
    what: "Inspection software",
    how: "Next.js on Vercel, staging",
    shot: "/sites/dhs.jpg",
    staging: true,
  },
  {
    name: "Manucan",
    url: "https://manucan.vercel.app/",
    what: "Manufacturing jobs across Canada",
    how: "Next.js on Vercel, staging",
    shot: "/sites/manucan.jpg",
    staging: true,
  },
  {
    name: "Zenith Glass",
    url: "https://zenith-7-may.vercel.app/",
    what: "Architectural glass processing",
    how: "Built from scratch with AI, awaiting sign-off",
    shot: "/sites/zenith.jpg",
    staging: true,
  },
  {
    name: "Mowito",
    url: "https://mowito.vercel.app/",
    what: "Machine vision for robot arms",
    how: "Next.js on Vercel, staging",
    shot: "/sites/mowito.jpg",
    staging: true,
  },
  {
    name: "Evergreen Seamless",
    url: "https://www.evergreenseamless.com/",
    what: "Seamless steel pipes and tubes",
    how: "Moved off Webflow to self-hosted Next.js",
    shot: "/sites/evergreen.jpg",
    migrated: true,
    hidden: true,
  },
];
