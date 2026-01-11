import { ReactNode } from "react";
import "./globals.css";
import MainHeader from "@/components/MainHeader";

export const metadata = {
  title: "Next.js News",
  description: "Explore news and updates around the world.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div id="page">
          <MainHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
