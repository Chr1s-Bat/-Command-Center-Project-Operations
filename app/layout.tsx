import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Military Command Center",
  description: "Midterm Assignment 4 by Christian G. Babatuan",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
