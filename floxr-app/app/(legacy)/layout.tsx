import type { Metadata } from "next";
import "./globals.css";

// Root layout for the admin page and the retired HR app. The public site has
// its own root layout in app/(site) so none of these styles or fonts reach it.
export const metadata: Metadata = {
  title: "Floxr admin",
  robots: { index: false, follow: false },
};

export default function LegacyLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;300;400;500;600&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="text-on-background font-body-md antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
