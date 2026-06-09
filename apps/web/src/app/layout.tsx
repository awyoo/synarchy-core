import type { Metadata } from "next";
import "./globals.css";

const title = "Synarchy — Synthetic Governance";
const description = "AI-powered collective governance protocol on Stellar";

export const metadata: Metadata = {
  title,
  description,
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title,
    description,
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Synarchy Synthetic Governance Protocol",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
