import type { Metadata } from "next";
import "./globals.scss";
import { Footer, Header } from "@/components";

export const metadata: Metadata = {
  title: {
    default: "Saeed Abdilar | Senior Software Engineer",
    template: "%s | Saeed Abdilar"
  },
  description: "Senior Frontend Engineer specializing in React, Next.js, TypeScript, and frontend architecture.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
