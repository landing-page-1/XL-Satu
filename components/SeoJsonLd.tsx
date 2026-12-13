import React from "react";
import { faqs, ftthPackages, fwaPackages } from "@/data/content";

const parseRupiah = (price: string): string => {
  return price.replace(/[^0-9]/g, "");
};

export default function SeoJsonLd() {
  const siteUrl = "https://internet-cepat.id";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Internet Cepat ID",
        description:
          "Partner penjualan mandiri layanan internet rumah XL SATU Fiber (FTTH) dan 5G FWA unlimited.",
        inLanguage: "id-ID",
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#business`,
        name: "Internet Cepat ID",
        url: siteUrl,
        image: `${siteUrl}/dokum-xl1.jpg`,
        logo: `${siteUrl}/icon.svg`,
        telephone: "+6287874103003",
        priceRange: "Rp 205.350 - Rp 877.000",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Jl. H. R. Rasuna Said No. 11–12 Blok X5, RT.7/RW.2, Kuningan Tim., Kec. Setiabudi",
          addressLocality: "Jakarta Selatan",
          addressRegion: "DKI Jakarta",
          postalCode: "12950",
          addressCountry: "ID",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "08:00",
          closes: "21:00",
        },
        contactPoint: {
          "@type": "ContactPoint",
          name: "Yanti",
          telephone: "+6287874103003",
          contactType: "sales",
          availableLanguage: ["Indonesian"],
        },
        areaServed: {
          "@type": "Country",
          name: "Indonesia",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "OfferCatalog",
        "@id": `${siteUrl}/#packages`,
        name: "Paket Internet Rumah XL SATU FWA & FTTH",
        itemListElement: [
          ...fwaPackages.map((pkg) => ({
            "@type": "Offer",
            name: `XL SATU FWA ${pkg.speed} Mbps - ${pkg.title} (${pkg.duration})`,
            price: parseRupiah(pkg.price),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${siteUrl}/#paket-fwa`,
          })),
          ...ftthPackages.map((pkg) => ({
            "@type": "Offer",
            name: `XL SATU Fiber FTTH ${pkg.speed} Mbps - ${pkg.tier}`,
            price: parseRupiah(pkg.price),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${siteUrl}/#paket-ftth`,
          })),
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
