import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["cyrillic", "latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ООО РПСС (Региональная пожарно-спасательная служба) — пожарная безопасность в Усинске",
    template: "%s | ООО РПСС",
  },
  description:
    "ООО РПСС (Региональная пожарно-спасательная служба): проектирование, монтаж и обслуживание пожарной сигнализации, СКУД и видеонаблюдения, заправка и поверка огнетушителей. Усинск, Республика Коми.",
  keywords: [
    "пожарная сигнализация Усинск",
    "РПС Сигнализация",
    "ООО РПСС",
    "Региональная пожарно-спасательная служба",
    "заправка огнетушителей Усинск",
    "СКУД Республика Коми",
    "видеонаблюдение Усинск",
    "пожарный надзор Коми",
    "монтаж пожарной сигнализации",
  ],
  authors: [{ name: "ООО РПСС (Региональная пожарно-спасательная служба)" }],
  creator: "ООО РПСС",
  publisher: "ООО РПСС",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ООО РПСС — пожарная безопасность в Усинске и Республике Коми",
    description:
      "Проектирование, монтаж и обслуживание пожарной сигнализации, СКУД и видеонаблюдения. Более 10 лет опыта, выезд по всей Республике Коми.",
    locale: "ru_RU",
    siteName: "ООО РПСС (РПСС)",
    type: "website",
    url: "/",
    images: [
      {
        url: 'https://kovalevvova.github.io/ps-site/og-image.png',
        width: 1200,
        height: 630,
        alt: "ООО РПСС — пожарная безопасность",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ООО РПСС — пожарная безопасность в Усинске",
    description: "Проектирование, монтаж и обслуживание пожарной сигнализации.",
  },
  icons: {
    icon: [
      '/favicon.png',
      '/favicon.ico',
    ],
    apple: '/apple-touch-icon.png',
  },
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
};

export const viewport: Viewport = {
  themeColor: "#1a1a2e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

import {
  Organization,
  WebSite,
  BreadcrumbList,
  ContactPoint,
} from "@/components/Schema";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={inter.variable}>
      <body className="font-sans">
        {children}
        <Organization schema={{
          "@type": "Organization",
          name: "ООО РПСС (Региональная пожарно-спасательная служба)",
          alternateName: "РПС Сигнализация",
          url: "https://rps-sign.ru",
          logo: "https://rps-sign.ru/logo.png",
          telephone: "+7-821-54-21-286",
          email: "info@rps-sign.ru",
          address: {
            "@type": "PostalAddress",
            streetAddress: "ул. Советская, д. 13",
            addressLocality: "Усинск",
            addressRegion: "Республика Коми",
            postalCode: "169300",
            addressCountry: "RU",
          },
          foundingDate: "2014",
          description: "Проектирование, монтаж и обслуживание пожарной сигнализации, СКУД и видеонаблюдения.",
          areaServed: { "@type": "AdministrativeArea", name: "Республика Коми" },
        } as any} />
        <WebSite schema={{
          "@type": "WebSite",
          name: "ООО РПСС (РПСС)",
          url: "https://rps-sign.ru",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://rps-sign.ru/?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        } as any} />
        <BreadcrumbList schema={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Главная", item: "https://rps-sign.ru" },
          ],
        } as any} />
        <ContactPoint schema={{
          "@type": "ContactPoint",
          telephone: "+7-821-54-21-286",
          contactType: "sales",
          areaServed: "RU",
          availableLanguage: "Russian",
        } as any} />
      </body>
    </html>
  );
}
