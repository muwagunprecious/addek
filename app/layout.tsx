import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ADDEK — African Multilingual AI Smart Speaker",
  description:
    "Discover ADDEK, a hybrid multilingual smart speaker designed to understand and speak African languages. Building the future of African voice technology.",
  openGraph: {
    title: "ADDEK — African Multilingual AI Smart Speaker",
    description:
      "Discover ADDEK, a hybrid multilingual smart speaker designed to understand and speak African languages. Building the future of African voice technology.",
    type: "website",
    locale: "en_US",
    siteName: "ADDEK",
  },
  twitter: {
    card: "summary_large_image",
    title: "ADDEK — African Multilingual AI Smart Speaker",
    description:
      "A voice that knows Africa. Hybrid multilingual smart speaker designed to understand and speak African languages.",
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
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white text-[#080A08] antialiased selection:bg-[#C8F000] selection:text-[#080A08]">
        {children}
      </body>
    </html>
  );
}
