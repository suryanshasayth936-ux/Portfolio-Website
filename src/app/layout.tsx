import type { Metadata } from "next";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";
import "@fontsource/im-fell-english/400.css";
import "@fontsource/im-fell-english/400-italic.css";
import "@fontsource-variable/lora";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

const siteTitle = "Suryansh Seth — Explorer's Portfolio & Charted Works";
const siteDescription =
  "Antique cartographer's portfolio of Suryansh Seth, B.Tech CSE (AI & ML) undergraduate building full-stack web applications, isolated execution systems, and open-source software.";

export const metadata: Metadata = {
  metadataBase: new URL("https://suryanshseth.tech"),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Suryansh Seth",
    "Full Stack Developer",
    "Software Engineering Intern",
    "Open Source Contributor",
    "stdlib-js",
    "sympy",
    "React",
    "Node.js",
    "FastAPI",
    "Python",
    "C++",
  ],
  authors: [{ name: "Suryansh Seth" }],
  openGraph: {
    type: "website",
    url: "https://suryanshseth.tech",
    locale: "en_IN",
    title: siteTitle,
    description: siteDescription,
    siteName: "Suryansh Seth — Explorer's Map",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-parchment text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
