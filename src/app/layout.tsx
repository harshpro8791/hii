import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Athenaeum — Personal Life Mastery Academy",
  description:
    "A private university for one: train your mind, body, creativity and discipline through daily missions, interactive academies and measurable mastery.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-900 antialiased">{children}</body>
    </html>
  );
}
