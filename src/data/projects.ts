export interface ProjectImage {
  id: string;
  /** Media kind: real image or looping video */
  kind: "image" | "video";
  /** Public asset path (e.g. "/projects/tugtog/01-home-screen.jpg") */
  src: string;
  /** Optional fast-start H.264 MP4 fallback for video items */
  mp4Src?: string;
  /** Optional first-frame poster image shown immediately while video buffers */
  poster?: string;
  /** Intrinsic media dimensions to prevent layout shift */
  width: number;
  height: number;
  /** Natural aspect ratio (e.g. "4 / 3") so images fill all 5 columns with zero cropping or stretching */
  aspectRatio: string;
  /** Solid color surface shown while loading */
  placeholderColor: string;
  /** Optional per-image caption for the hybrid readout in columns 10-12 */
  caption?: string;
  alt: string;
}

export interface Project {
  id: string;
  name: string;
  year: string;
  techStack: string;
  description: string;
  images: ProjectImage[];
}

export const PROJECTS: Project[] = [
  {
    id: "tugtog",
    name: "TugTog",
    year: "2026",
    techStack: "Flutter, Dart, Supabase",
    description:
      "A peer-to-peer mobile marketplace for buying and selling vinyl records and CDs in the Philippines. It has a barcode scanner for quick metadata lookup, plus in-app chat with offers, buyer protection, and local courier integration.",
    images: [
      {
        id: "tugtog-03-scanner",
        kind: "video",
        src: "/projects/tugtog/03-scanner.webm",
        mp4Src: "/projects/tugtog/03-scanner.mp4",
        poster: "/projects/tugtog/03-scanner-poster.jpg",
        width: 1920,
        height: 1080,
        aspectRatio: "16 / 9",
        placeholderColor: "#18181B",
        alt: "TugTog barcode scanner and batch listing queue motion showcase",
      },
      {
        id: "tugtog-01-home",
        kind: "image",
        src: "/projects/tugtog/01-home-screen.jpg",
        width: 1536,
        height: 2048,
        aspectRatio: "3 / 4",
        placeholderColor: "#D8D8D8",
        alt: "TugTog dark-mode marketplace home screen held in hand on iPhone 17",
      },
      {
        id: "tugtog-02-icon",
        kind: "image",
        src: "/projects/tugtog/02-app-icon-dock.jpg",
        width: 2560,
        height: 1440,
        aspectRatio: "16 / 9",
        placeholderColor: "#C8BAFA",
        alt: "TugTog vinyl app icon displayed in the dark iOS dock on a lavender studio backdrop",
      },
      {
        id: "tugtog-04-buyer",
        kind: "video",
        src: "/projects/tugtog/04-buyer.webm",
        mp4Src: "/projects/tugtog/04-buyer.mp4",
        poster: "/projects/tugtog/04-buyer-poster.jpg",
        width: 1920,
        height: 1080,
        aspectRatio: "16 / 9",
        placeholderColor: "#D8D8D8",
        alt: "TugTog buyer journey from exploring listings to sending an in-chat offer",
      },
    ],
  },
  {
    id: "5deb",
    name: "5DEB",
    year: "2026",
    techStack: "React, TypeScript, Tailwind, Firebase",
    description:
      "A point-of-sale and operations web app for a multi-branch LPG distributor in Metro Manila. It handles order dispatch, wholesale and branch pricing, 80mm thermal receipt printing, daily expenses and cash remittances, and customer refill cycle tracking.",
    images: [
      {
        id: "5deb-01-dashboard",
        kind: "image",
        src: "/projects/5deb/01-dashboard-desktop.jpg",
        width: 1536,
        height: 2048,
        aspectRatio: "3 / 4",
        placeholderColor: "#000000",
        alt: "5DEB Marketing expanded desktop dashboard showing multi-branch pending deliveries, unpaid accounts, daily earnings, and cylinder quotas",
      },
      {
        id: "5deb-02-film",
        kind: "video",
        src: "/projects/5deb/02-5deb-film.webm",
        mp4Src: "/projects/5deb/02-5deb-film.mp4",
        poster: "/projects/5deb/02-5deb-film-poster.jpg",
        width: 1080,
        height: 1440,
        aspectRatio: "3 / 4",
        placeholderColor: "#F4F4F5",
        alt: "5DEB Marketing product showcase film highlighting order dispatch, thermal receipts, and branch workflows",
      },
      {
        id: "5deb-03-reports",
        kind: "image",
        src: "/projects/5deb/03-reports-desktop.jpg",
        width: 2560,
        height: 1440,
        aspectRatio: "16 / 9",
        placeholderColor: "#000000",
        alt: "5DEB Marketing Customer Reorder Hub tracking overdue refills, upcoming cycles, and consumption baselines across branches",
      },
      {
        id: "5deb-04-trio",
        kind: "video",
        src: "/projects/5deb/04-5deb-trio.webm",
        mp4Src: "/projects/5deb/04-5deb-trio.mp4",
        poster: "/projects/5deb/04-5deb-trio-poster.jpg",
        width: 1920,
        height: 1080,
        aspectRatio: "16 / 9",
        placeholderColor: "#F4F4F5",
        alt: "5DEB Marketing multi-screen motion showcase across desktop and mobile operations",
      },
    ],
  },
];
