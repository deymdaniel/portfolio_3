import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const siteName = "Daniel Biacan III";
const siteTitle = "Daniel Biacan III — Product Design & Engineering";
const siteDescription =
  "Computer Science student based in Manila, Philippines focused on product design and mobile & web development.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  url: "https://danielbiacan.com",
  email: "mailto:danielbiacaniii@gmail.com",
  jobTitle: "Product Designer & Software Developer",
  description: siteDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Manila",
    addressCountry: "PH",
  },
  sameAs: [
    "https://github.com/deymdaniel",
    "https://www.linkedin.com/in/danielbiacan/",
  ],
};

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
    siteName,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Daniel Biacan III — Product Design & Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-dvh flex flex-col bg-background text-foreground p-[8px]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
