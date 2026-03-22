import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Archivo } from "next/font/google";



export const metadata: Metadata = {
  title: 'Sweet Delights Bakery - Freshly Baked Goods & Custom Cakes',
  description: 'Indulge in artisan breads, delectable pastries, and custom cakes from Sweet Delights Bakery. Baked fresh daily with love and the finest ingredients for every occasion.',
  keywords: ["bakery, custom cakes, pastries, artisan bread, fresh baked goods, local bakery, desserts, croissants, cupcakes, eclairs, cookies"],
  openGraph: {
    "title": "Sweet Delights Bakery - Freshly Baked Goods & Custom Cakes",
    "description": "Indulge in artisan breads, delectable pastries, and custom cakes from Sweet Delights Bakery. Baked fresh daily with love and the finest ingredients for every occasion.",
    "url": "https://sweetdelightsbakery.com",
    "siteName": "Sweet Delights Bakery",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/coffee-cup-with-sweet-buns-table_23-2148039800.jpg",
        "alt": "Assortment of freshly baked pastries and cakes"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Sweet Delights Bakery - Freshly Baked Goods & Custom Cakes",
    "description": "Indulge in artisan breads, delectable pastries, and custom cakes from Sweet Delights Bakery. Baked fresh daily with love and the finest ingredients for every occasion.",
    "images": [
      "http://img.b2bpic.net/free-photo/coffee-cup-with-sweet-buns-table_23-2148039800.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${archivo.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
