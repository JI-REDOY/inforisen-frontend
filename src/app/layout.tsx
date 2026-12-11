import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans, Poetsen_One } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist-mono",
});

const poetsenOne = Poetsen_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-poetsen",
});

export const metadata: Metadata = {
  title: "Inforisen — World's Best and Cheapest SMM Panel Services Provider",
  description:
    "4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders begin in 1 minute.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${geistMono.variable} ${poetsenOne.variable}`}
    >
      <body className="font-sans antialiased bg-[#070605] text-white selection:bg-orange-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}