import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import { SITE_CONFIG } from "@/lib/mocan-data";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Mộc An Hill - Nghỉ dưỡng thiên nhiên | Thuê nguyên khu 3.000m²",
  description:
    "Khu nghỉ dưỡng Mộc An Hill - Tựa lưng vào núi, tách biệt ồn ào. Thuê trọn khu 3.000m² cho 12–20 khách, bể bơi 50m³, Bi-a, BBQ, lửa trại. Hotline/Zalo Mr Tùng: 0986683168.",
  keywords: [
    "Mộc An Hill",
    "nghỉ dưỡng thiên nhiên",
    "homestay nguyên căn",
    "thuê nguyên khu",
    "view núi Tây Bắc",
    "nghỉ dưỡng gia đình",
  ],
  openGraph: {
    title: "Mộc An Hill - Nghỉ dưỡng thiên nhiên",
    description:
      "Thuê trọn khu 3.000m² (12–20 khách), bể bơi 50m³, BBQ ngoài trời, lửa trại. Liên hệ Mr Tùng: 0986683168.",
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: SITE_CONFIG.heroImage,
        alt: "Mộc An Hill - Khu nghỉ dưỡng thiên nhiên",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
};

const LODGING_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.intro,
  telephone: SITE_CONFIG.phone,
  priceRange: "3.500.000đ - 5.000.000đ / đêm",
  image: SITE_CONFIG.heroImage,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`dark bg-zinc-950 ${geist.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased bg-zinc-950 text-zinc-50 selection:bg-emerald-500 selection:text-zinc-950">
        {children}
        <Toaster theme="dark" richColors position="top-center" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LODGING_JSON_LD) }}
        />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
