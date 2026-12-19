import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const hind = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL && { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) }),
  title: "আলোকিত টেলিকম — ড্রাইভ অফার, রিচার্জ আর ওয়ালেট টপ-আপ",
  description:
    "সব সিমের ড্রাইভ অফার এক অ্যাপে। বিকাশ, নগদ, রকেট বা উপায়ে টাকা পাঠান, কয়েক সেকেন্ডে ব্যালেন্স যোগ। আলোকিত টেলিকম গ্রাহক অ্যাপ ডাউনলোড করুন।",
  openGraph: {
    title: "আলোকিত টেলিকম",
    description: "সব সিমের ড্রাইভ অফার, এক ট্যাপে।",
    images: ["/brand/logo.png"],
    locale: "bn_BD",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07110D",
};

// Runs before the first paint: marks the page so scroll-reveal elements
// start hidden only when animations will actually run.
const motionFlag = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className={`${hind.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
