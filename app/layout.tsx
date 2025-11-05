import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salut",
  description: "Une salutation chaleureuse propulsée par Next.js"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
