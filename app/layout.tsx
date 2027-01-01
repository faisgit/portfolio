import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Faisal Ansari — Mobile & Full-Stack Developer",
  description:
    "Portfolio of Faisal Ansari, a Mobile & Full-Stack Developer building cross-platform Flutter, React Native, Kotlin, Next.js, and Express.js products.",
  openGraph: {
    title: "Faisal Ansari — Mobile & Full-Stack Developer",
    description:
      "Cross-platform mobile apps, native Android integrations, and full-stack web systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${monoFont.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#08090a] text-zinc-100">
        {children}
      </body>
    </html>
  );
}
