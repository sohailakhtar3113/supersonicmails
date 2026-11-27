import Script from "next/script";
import "./globals.css";

const GA_ID = "G-7P5TEYV9XL";

export const metadata = {
  // Without this, relative Open Graph image paths on the case-study routes
  // resolve against http://localhost:3000 and break when shared.
  metadataBase: new URL("https://supersonicmails.com"),
  title: "Supersonic Mails — Make More Profits Without Running More Ads",
  description:
    "ROI-first retention framework for ecom brands scaling past $100k/month. Turn browse abandoners into loyal repeat buyers and extract 20–45% new monthly revenue.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        {/* Google Analytics 4 (account "Supersonic Mails", stream "Supersonic Mails Website") */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
        {/* "Pick 2 Cards" gift popup (opens after 5s on every page). Settings live in public/card-flip.js */}
        <Script src="/card-flip.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
