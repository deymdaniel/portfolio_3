import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const siteTitle = "Daniel Biacan III";
const siteDescription =
  "Portfolio of Daniel Biacan III — Product Design, Mobile & Web Engineering.";

export const metadata: Metadata = {
  metadataBase: new URL("https://danielbiacan.com"),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://danielbiacan.com",
    siteName: siteTitle,
    type: "website",
    images: [
      {
        url: "/projects/tugtog/02-app-icon-dock.jpg",
        width: 2560,
        height: 1440,
        alt: "Daniel Biacan III Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/projects/tugtog/02-app-icon-dock.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-dvh flex flex-col bg-background text-foreground font-sans p-[8px]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
