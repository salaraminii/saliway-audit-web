import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saliway AI Audit",
  description: "Find where AI can help your small business, and what to do first.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
