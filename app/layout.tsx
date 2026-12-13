import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://internet-cepat.id"),
  title: {
    default: "Internet Cepat ID - Partner Penjualan Internet Rumah XL SATU | Promo FWA & FTTH",
    template: "%s | Internet Cepat ID",
  },
  description:
    "Pasang WiFi XL SATU Fiber (FTTH) dan 5G FWA unlimited untuk rumah & usaha mulai Rp 205.350/bulan. Cek jangkauan area gratis, tanpa batas kuota, proses cepat via WhatsApp.",
  keywords: [
    "XL SATU",
    "XL SATU Fiber",
    "XL SATU FWA",
    "pasang wifi XL SATU",
    "internet rumah unlimited",
    "paket wifi murah",
    "Internet Cepat ID",
    "cek area XL SATU",
  ],
  alternates: {
    canonical: "/",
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
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://internet-cepat.id",
    siteName: "Internet Cepat ID",
    title: "Internet Cepat ID - Promo Pasang WiFi XL SATU Fiber & 5G FWA Unlimited",
    description:
      "Pasang internet rumah XL SATU Fiber (FTTH) hingga 500 Mbps & 5G FWA unlimited mulai Rp 205.350/bulan. Konsultasi & cek area gratis.",
    images: [
      {
        url: "/dokum-xl1.jpg",
        width: 1200,
        height: 800,
        alt: "Pemasangan jaringan internet rumah XL SATU oleh teknisi lapangan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Internet Cepat ID - Promo Pasang WiFi XL SATU Fiber & 5G FWA",
    description:
      "Pasang internet rumah XL SATU Fiber (FTTH) & 5G FWA unlimited mulai Rp 205.350/bulan. Cek area gratis via WhatsApp.",
    images: ["/dokum-xl1.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = "GTM-NW6Z4NDF";
  const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
  const googleAdsWaLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_WA_LABEL || "";

  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} font-sans antialiased bg-slate-50 text-slate-900 selection:bg-blue-200 selection:text-blue-900`}
      >
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {children}

        {/* Google Tag Manager Initialization + Optional Direct Google Ads Tag */}
        {googleAdsId && (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`}
            strategy="afterInteractive"
          />
        )}
        <Script id="gtm-and-ads-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              'gtm.start': new Date().getTime(),
              event: 'gtm.js'
            });

            (function() {
              try {
                var params = new URLSearchParams(window.location.search);
                var keys = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
                var found = {};
                var hasAny = false;
                for (var i = 0; i < keys.length; i++) {
                  var val = params.get(keys[i]);
                  if (val) {
                    found[keys[i]] = val;
                    hasAny = true;
                  }
                }
                if (hasAny) {
                  sessionStorage.setItem('ic_ad_attribution', JSON.stringify(found));
                }
              } catch (e) {}
            })();

            function getAdAttribution() {
              try {
                var raw = sessionStorage.getItem('ic_ad_attribution');
                return raw ? JSON.parse(raw) : {};
              } catch (e) {
                return {};
              }
            }

            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = window.gtag || gtag;

            ${googleAdsId ? `
            gtag('js', new Date());
            gtag('config', '${googleAdsId}');
            ` : ""}

            document.addEventListener('click', function(e) {
              var anchor = e.target && e.target.closest ? e.target.closest('a') : null;
              if (!anchor) return;
              var href = anchor.getAttribute('href') || '';
              if (href.indexOf('wa.me/') !== -1) {
                var attr = getAdAttribution();
                window.dataLayer.push(Object.assign({
                  event: 'whatsapp_click',
                  whatsapp_url: href,
                  link_text: (anchor.innerText || '').trim(),
                  cta_location: anchor.getAttribute('data-cta') || 'link'
                }, attr));
                ${googleAdsId && googleAdsWaLabel ? `
                gtag('event', 'conversion', {
                  send_to: '${googleAdsId}/${googleAdsWaLabel}'
                });
                ` : ""}
              }
            });
          `}
        </Script>
        <Script
          id="google-tag-manager"
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
