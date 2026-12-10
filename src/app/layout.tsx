import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Crimson_Pro } from "next/font/google";
import Providers from "@/components/Providers";
import VegavanChatbot from "@/components/VegavanChatbot";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#522871",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://teamexcellentcareerinstitute.in"),
  title: {
    default:
      "Team Excellent - Best Coaching in Patna for JEE, NEET & Foundations",
    template: "%s",
  },
  description:
    "Team Excellent Career Institute in Patna offers classroom coaching for IIT-JEE (Main & Advanced), NEET UG, and Class 6-10 foundations with IITian and medical faculty.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/Favicon.webp", type: "image/webp" },
      { url: "/logo192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/logo192.png",
  },
  verification: {
    google: "Fyk-0aAvQv7Vk_18OmIA5B7Mn6MnJofTfs7ehmTB9P0",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://teamexcellentcareerinstitute.in/",
    siteName: "Team Excellent Career Institute",
    title:
      "Team Excellent - Coaching in Patna for IIT-JEE, NEET & Foundations",
    description:
      "Classroom coaching in Patna for IIT-JEE (Main & Advanced), NEET UG, and Class 6-10 foundations.",
    images: [
      {
        url: "/logo192.png",
        width: 192,
        height: 192,
        alt: "Team Excellent Career Institute Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Team Excellent - Coaching in Patna for IIT-JEE, NEET & Foundations",
    description:
      "Classroom coaching in Patna for IIT-JEE (Main & Advanced), NEET UG, and Class 6-10 foundations.",
    images: ["/logo192.png"],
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
      className={`${plusJakarta.variable} ${crimsonPro.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-zinc-900 selection:bg-[#522871]/15 selection:text-[#522871]">
        <Providers>{children}</Providers>
        <VegavanChatbot />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
