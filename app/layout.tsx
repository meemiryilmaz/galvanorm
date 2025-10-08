import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Galvanorm - Otomatik Kaplama Tesisleri",
  description: "Yüksek kalite galvaniz çözümlerimizle çeliği koruyor, endüstriye uzun ömürlü ve güvenilir ürünler kazandırıyoruz.",
  keywords: ["galvaniz", "kaplama", "yüzey işlem", "endüstriyel çözümler", "otomatik kaplama tesisleri"],
  icons: {
    icon: "/images/favicon.svg",
    shortcut: "/images/favicon.svg",
    apple: "/images/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="no-js">
      <head>
        {/* CSS in original order from index.html */}
        <link rel="stylesheet" href="/css/2aYWVMoqxr1f.css" />
        <link rel="stylesheet" href="/css/5C9WKqM2JmrA.css" />
        <link rel="stylesheet" href="/css/S7diyqBb7kvX.css" />
        <link rel="stylesheet" href="/css/tQnqUBEQ6RvT.css" />
        <link rel="stylesheet" href="/css/w6vM9RnRoDJo.css" />
        <link rel="stylesheet" href="/css/sFRlRKiat1Sj.css" />
        <link rel="stylesheet" href="/css/HXq58HLI9bYW.css" />
        <link rel="stylesheet" href="/css/EmDG20WiAq08.css" />
        <link rel="stylesheet" href="/css/ICSzMVidDe4g.css" />
        <link rel="stylesheet" href="/css/0KMXjqJpzxic.css" />
        <link rel="stylesheet" href="/css/language-switcher.css" />
        <link rel="stylesheet" href="/css/aspect-lock.css" />
        <link rel="stylesheet" href="/css/project-fix.css" />
        <link rel="stylesheet" href="/css/pdf-section.css" />
        <link rel="stylesheet" href="/css/catalog-section.css" />
        <link rel="stylesheet" href="/css/footer-map.css" />
        <link rel="stylesheet" href="/css/about-intro.css" />
        <link rel="stylesheet" href="/css/about-ultra.css" />
        <link rel="stylesheet" href="/css/hero-video.css" />
        <link rel="stylesheet" href="/css/hero-equal.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body suppressHydrationWarning>
        <div className="body-overlay"></div>
        {children}
        
        {/* JS scripts in original order from index.html */}
        <Script src="/js/language-switcher-visual.js" strategy="afterInteractive" />
        <Script src="/js/smooth-scroll.js" strategy="afterInteractive" />
        <Script src="/js/menu-smooth-scroll.js" strategy="afterInteractive" />
        <Script src="/js/s8EWAgz8Miwu.js" strategy="afterInteractive" />
        <Script src="/js/dmfIE2lis4vZ.js" strategy="afterInteractive" />
        <Script src="/js/aOX9n9g69gh8.js" strategy="afterInteractive" />
        <Script src="/js/om0IAaRqyWdX.js" strategy="afterInteractive" />
        <Script src="/js/H4Ug1E76bCKA.js" strategy="afterInteractive" />
        <Script src="/js/Afp2siwJHFjm.js" strategy="afterInteractive" />
        <Script src="/js/yH5v6qrvJAD5.js" strategy="afterInteractive" />
        <Script src="/js/dCN01k4plV9w.js" strategy="afterInteractive" />
        <Script src="/js/MmToca957NqY.js" strategy="afterInteractive" />
        <Script src="/js/0JIn7IXvGTMO.js" strategy="afterInteractive" />
        <Script src="/js/gX6BxhvRTggP.js" strategy="afterInteractive" />
        <Script src="/js/k4qRZX9tDOFx.js" strategy="afterInteractive" />
        <Script src="/js/0tMpO5EF0nv7.js" strategy="afterInteractive" />
        <Script src="/js/fOs0xq0yHCDp.js" strategy="afterInteractive" />
        <Script src="/js/G0cSGSJXlVJZ.js" strategy="afterInteractive" />
        <Script src="/js/counter-animation.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
