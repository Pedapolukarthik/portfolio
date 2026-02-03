import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pedapolu Karthik | Software Engineer",
  description:
    "Pedapolu Karthik - Software Engineer building reliable, modern software products.",
  keywords: [
    "Pedapolu Karthik",
    "Software Engineer",
    "Java Full Stack",
    "React Developer",
    "Portfolio"
  ],
  authors: [{ name: "Pedapolu Karthik" }],
  openGraph: {
    title: "Pedapolu Karthik | Software Engineer",
    description:
      "Turning ideas into reliable software. Explore projects, skills, and achievements.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

