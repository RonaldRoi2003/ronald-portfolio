
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ronald Roi John Koang | Junior Full-Stack Software Engineer",
    template: "%s | Ronald Roi John Koang",
  },

  description:
    "Portfolio of Ronald Roi John Koang, a Computer Science graduate and Junior Full-Stack Software Engineer. Explore software development projects, machine learning research, web applications and technical experience.",

  applicationName: "Ronald Roi Portfolio",

  authors: [
    {
      name: "Ronald Roi John Koang",
      url: "https://linkedin.com/in/RonaldRoi",
    },
  ],

  creator: "Ronald Roi John Koang",

  keywords: [
    "Ronald Roi John Koang",
    "Software Engineer",
    "Junior Full-Stack Developer",
    "Computer Science Graduate",
    "React Developer",
    "Next.js Developer",
    "Python Developer",
    "Django Developer",
    "Machine Learning",
    "Software Engineering Portfolio",
  ],

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ronald Roi John Koang Portfolio",
    title: "Ronald Roi John Koang | Software Engineer",
    description:
      "Explore my software engineering projects, technical skills, academic research and professional experience.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
