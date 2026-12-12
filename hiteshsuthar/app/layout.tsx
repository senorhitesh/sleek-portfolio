import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Provider from "@/app/Provider";
const Neue = localFont({
  src: "../public/font/NMUltrabold.woff2",
  variable: "--font-Neue",
  display: "swap",
});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const intrumetalSerif = Instrument_Serif({
  variable: "--font-italic",
  subsets: ["latin"],
  weight: "400",
});
const siteUrl = "https://hiteshsuthar.xyz";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hitesh Suthar | Full-Stack Developer, Creator & Builder",
  description:
    "yo, I’m Hitesh, an engineer based in India, obsessed in building scalable web products, developer tools, and good design.",
  openGraph: {
    title: "Hitesh Suthar | Full-Stack Developer, Creator & Builder",
    description:
      "yo, I’m Hitesh, an engineer based in India, obsessed in building scalable web products, developer tools, and good design.",
    url: siteUrl,
    siteName: "Hitesh Suthar",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "./og-image.png",
        width: 1200,
        height: 630,
        alt: "Hitesh Suthar - Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hitesh Suthar | Full-Stack Developer, Creator & Builder",
    description:
      "yo, I’m Hitesh, an engineer based in India, obsessed in building scalable web products, developer tools, and good design.",
    images: ["./og-image.png"],
    creator: "@juststrwby",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://hiteshsuthar.xyz",
  },
};
const jsonLd = [
  {
    "@content": "https://shema.org",
    "@type": "Person",
    name: "Hitesh Suthar",
    url: "https://hiteshsuthar.xyz",
    jobTitle: "Full-Stack Developer",
    description:
      "yo, I’m Hitesh, an engineer based in India, obsessed in building scalable web products, developer tools, and good design.",
    image: "/profile.jpeg",
    sameAs: [
      "https://github.com/senorhitesh",
      "https://www.linkedin.com/in/hiteshsutharr",
      "https://x.com/juststrwby",
    ],
    knowsAbout: ["Next.js", "React", "TypeScript", "JavaScript", "Node.js"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Hitesh Suthar",
    url: "https://hiteshsuthar.xyz",
  },
];
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geistSans.variable} ${Neue.variable} ${intrumetalSerif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex realtive flex-col">
        {" "}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
