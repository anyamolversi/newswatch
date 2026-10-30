import type { Metadata } from "next";
import { DM_Sans, Newsreader, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Byline/Byte — How AI is changing journalism",
  description:
    "An independent editorial project about artificial intelligence, newsrooms and the future of journalism.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}
