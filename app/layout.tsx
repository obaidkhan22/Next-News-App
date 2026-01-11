import { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Next.js News",
  description: "Explore news and updates around the world.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
