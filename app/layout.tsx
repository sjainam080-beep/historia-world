
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HISTORIA — The Story of Humanity",
  description:
    "Explore human evolution, ancient civilizations, discoveries and the defining moments of human history.",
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
