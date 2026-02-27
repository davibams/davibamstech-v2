import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Davibams Tech Solutions | Web Solutions for Schools & Businesses",
  description:
    "Davibams Tech Solutions builds CBT examination systems, student portals, business and real estate websites, and custom web applications.",
  openGraph: {
    title: "Davibams Tech Solutions",
    description:
      "Smart web solutions for schools, businesses, and organizations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}