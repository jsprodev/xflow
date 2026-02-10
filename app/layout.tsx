import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus AI - The Future of Intelligence",
  description: "Revolutionary AI platform that transforms how businesses operate. Join the future today.",
  keywords: ["AI", "SaaS", "Machine Learning", "Automation", "Future Tech"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="grain">
        {children}
      </body>
    </html>
  );
}
