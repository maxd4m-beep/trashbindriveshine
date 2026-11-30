import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"
import "../styles/brand-theme.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "bin.drive.shine | Professional Trash Bin Cleaning Services in Suwanee, GA",
  description:
    "Professional trash bin cleaning services in Suwanee, GA. Transform dirty, smelly bins into spotless, sanitized containers with eco-friendly solutions. We bring all equipment—you just provide water. Fast, affordable, 5-star rated.",
  keywords: [
    "trash bin cleaning",
    "garbage can cleaning",
    "Suwanee GA",
    "Johns Creek",
    "Duluth",
    "Cumming",
    "professional cleaning",
    "eco-friendly cleaning",
    "sanitization",
    "bin cleaning service",
    "pressure washing",
    "deep sanitization",
    "odor elimination",
    "garbage disposal cleaning",
    "trash can sanitization",
  ],
  generator: "v0.app",
  applicationName: "Bin Drive Shine",
  referrer: "strict-origin-when-cross-origin",
  creator: "Bin Drive Shine",
  publisher: "Bin Drive Shine",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bindriveshinine.com",
    siteName: "Bin Drive Shine",
    title: "Professional Trash Bin Cleaning - Suwanee, GA | Bin Drive Shine",
    description:
      "Expert trash bin cleaning with hospital-grade sanitization. We bring everything, you provide water. Serving Suwanee, Johns Creek, Duluth, and Cumming, GA.",
    images: [
      {
        url: "https://bindriveshinine.com/logo.svg",
        width: 1200,
        height: 1200,
        alt: "Bin Drive Shine - Professional Trash Bin Cleaning Logo",
      },
      {
        url: "https://bindriveshinine.com/logo.svg",
        width: 630,
        height: 630,
        alt: "Professional Trash Bin Cleaning Services in Suwanee, GA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "bin.drive.shine | Professional Trash Bin Cleaning",
    description:
      "Transform your dirty bins into spotless, sanitized containers. We bring all equipment—you provide water.",
    creator: "@bindriveshine",
    images: ["https://bindriveshinine.com/logo.svg"],
  },
  icons: {
    icon: [
      {
        url: "/logo.svg",
        type: "image/png",
        sizes: "any",
      },
      {
        url: "/logo.svg",
        type: "image/png",
        sizes: "192x192",
      },
      {
        url: "/logo.svg",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    shortcut: "/logo.svg",
    apple: [
      {
        url: "/logo.svg",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
  alternates: {
    canonical: "https://bindriveshinine.com",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09140e" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" type="image/png" href="/logo.svg" sizes="any" />
        <link rel="apple-touch-icon" href="/logo.svg" />
        <link rel="shortcut icon" href="/logo.svg" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Bin Drive Shine",
              image: "https://bindriveshinine.com/logo.svg",
              logo: {
                "@type": "ImageObject",
                url: "https://bindriveshinine.com/logo.svg",
                width: 1200,
                height: 1200,
              },
              description:
                "Professional trash bin cleaning services with eco-friendly solutions and hospital-grade sanitization. We bring all equipment and supplies—you just provide water access.",
              url: "https://bindriveshinine.com",
              telephone: "470-779-8426",
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Suwanee",
                addressRegion: "GA",
                postalCode: "30024",
                addressCountry: "US",
              },
              areaServed: [
                {
                  "@type": "City",
                  name: "Suwanee",
                },
                {
                  "@type": "City",
                  name: "Johns Creek",
                },
                {
                  "@type": "City",
                  name: "Duluth",
                },
                {
                  "@type": "City",
                  name: "Cumming",
                },
              ],
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "08:00",
                  closes: "18:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "09:00",
                  closes: "16:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Sunday",
                  opens: "Closed",
                },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5",
                ratingCount: "50",
                bestRating: "5",
                worstRating: "1",
              },
              service: [
                {
                  "@type": "Service",
                  name: "Deep Sanitization",
                  description:
                    "Hospital-grade disinfection eliminating 99.9% of bacteria and viruses. Professional trash bin sanitization service.",
                  provider: {
                    "@type": "LocalBusiness",
                    name: "Bin Drive Shine",
                  },
                },
                {
                  "@type": "Service",
                  name: "Pressure Washing",
                  description: "High-pressure cleaning system removing stubborn stains and buildup from trash bins.",
                  provider: {
                    "@type": "LocalBusiness",
                    name: "Bin Drive Shine",
                  },
                },
                {
                  "@type": "Service",
                  name: "Deodorizing",
                  description: "Advanced odor elimination at the molecular level for trash bins.",
                  provider: {
                    "@type": "LocalBusiness",
                    name: "Bin Drive Shine",
                  },
                },
                {
                  "@type": "Service",
                  name: "Eco-Friendly Treatment",
                  description:
                    "Environmentally safe cleaning products that are tough on dirt but gentle on family and planet.",
                  provider: {
                    "@type": "LocalBusiness",
                    name: "Bin Drive Shine",
                  },
                },
              ],
              sameAs: ["https://www.facebook.com/bindriveshione", "https://www.instagram.com/bindriveshione"],
            }),
          }}
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={`font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
