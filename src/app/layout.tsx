import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PixelCraft Studios | Commercial & Product Photography Coimbatore",
  description:
    "Premium commercial and product photography studio in Coimbatore. Expert visual storytelling for brands, e-commerce, corporate events, and luxury products. Book your session today.",
  keywords:
    "photography studio coimbatore, commercial photography, product photography, brand photography, e-commerce photography, corporate photography",
  openGraph: {
    title: "PixelCraft Studios | Commercial & Product Photography Coimbatore",
    description:
      "Premium commercial and product photography studio in Coimbatore. Expert visual storytelling for brands.",
    type: "website",
    locale: "en_IN",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
