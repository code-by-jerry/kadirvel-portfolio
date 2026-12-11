import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { profile } from "@/content/portfolio";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const title = `${profile.name} — Portfolio`;
const description = `${profile.roles.join(" / ")} based in ${profile.location}.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
