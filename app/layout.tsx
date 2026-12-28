import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADDEK — Technology. In our own voice.",
  description:
    "Indigenous. Smart. Efficient. ADDEK is building a hybrid multilingual smart speaker shaped around African languages and everyday lives.",
  openGraph: {
    title: "ADDEK — Technology. In our own voice.",
    description:
      "Indigenous. Smart. Efficient. A voice experience closer to home, shaped around our languages and everyday lives.",
    type: "website",
    locale: "en_US",
    siteName: "ADDEK",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0A0D08" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0A0D08] text-white antialiased selection:bg-[#B8FF00] selection:text-[#0A0D08]">
        {children}
      </body>
    </html>
  );
}
