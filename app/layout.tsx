import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bairagi Estates — Social Media Hub",
  description: "Manage all social media content, leads, and analytics for Bairagi Estates real estate.",
  keywords: "real estate, Kolkata, Bairagi Estates, property, social media",
  openGraph: {
    title: "Bairagi Estates — Social Media Hub",
    description: "Real estate social media management platform",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="antialiased">{children}</body>
      </html>
    </ClerkProvider>
  );
}
