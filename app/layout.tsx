import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { PostHogInit } from "@/components/posthog-init";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Percussion Writing by Mark Saenz",
  description:
    "Custom marching percussion arranging for programs of every level, led by Mark Saenz.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <PostHogInit />
        {children}
      </body>
    </html>
  );
}
