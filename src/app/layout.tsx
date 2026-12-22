import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daniel Biacan III",
  description: "Daniel Biacan III",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-dvh flex flex-col bg-background text-foreground font-sans p-[8px]">
        {children}
      </body>
    </html>
  );
}
