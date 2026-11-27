import Script from "next/script";
import "./globals.css";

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
        {/* "Pick 2 Cards" gift popup (opens after 5s on every page). Settings live in public/card-flip.js */}
        <Script src="/card-flip.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
