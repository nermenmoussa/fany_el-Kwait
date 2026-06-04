import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "فني الكويت | تركيب كاميرات مراقبة انتركم بدالات باناسونيك قفل ذكي - 92220730",
  description: "فني الكويت المتخصص في تركيب كاميرات مراقبة، انتركم، بدالات باناسونيك، قفل باب ذكي، سماعات سقف، اجهزة البصمة، شبكات انترنت. اتصل 92220730 - خدمة 24 ساعة في جميع مناطق الكويت",
  keywords: "فني الكويت, كاميرات مراقبة, انتركم, بدالة باناسونيك, قفل ذكي, سماعات سقف, اجهزة بصمة, شبكات انترنت, تليفون ارضي, تركيب كاميرات, فني كاميرات الكويت, homesetup",
  openGraph: {
    title: "فني الكويت | تركيب كاميرات مراقبة وأجهزة أمن - 92220730",
    description: "خدمات تركيب أنظمة الأمن والاتصالات في الكويت. فريق متخصص، أسعار مناسبة، ضمان على الأعمال.",
    locale: "ar_KW",
    type: "website",
    url: "https://homesetupkw.com",
    siteName: "فني الكويت - هوم سيتب",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: "https://homesetupkw.com" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="geo.region" content="KW" />
        <meta name="geo.placename" content="Kuwait" />
        <meta name="theme-color" content="#0a7c5c" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "فني الكويت - هوم سيتب",
          "telephone": "+96592220730",
          "address": { "@type": "PostalAddress", "addressLocality": "حولي", "addressCountry": "KW" },
          "url": "https://homesetupkw.com",
          "priceRange": "$$",
          "openingHours": "Mo-Su 00:00-24:00",
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "5", "reviewCount": "500" },
          "areaServed": ["الكويت","حولي","الاحمدي","الفروانية","الجهراء","مبارك الكبير"]
        })}} />
      </head>
      <body suppressHydrationWarning={true}>{children}</body>
    </html>
  );
}
