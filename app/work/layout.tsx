import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Before & After Cleaning Gallery | Professional Trash Bin Cleaning",
  description:
    "See our stunning before and after cleaning transformations. Professional trash bin cleaning results in Suwanee, GA - deep sanitization, pressure washing, and complete odor elimination.",
  keywords: [
    "before and after cleaning",
    "trash bin cleaning results",
    "garbage can transformation",
    "professional cleaning portfolio",
    "Suwanee GA cleaning",
    "deep sanitization results",
    "pressure washing before after",
  ],
  openGraph: {
    title: "Before & After Cleaning Gallery - Bin Drive Shine",
    description: "Professional trash bin cleaning transformations and results gallery",
    url: "https://bindriveshinine.com/work",
    type: "website",
    images: [
      {
        url: "https://bindriveshinine.com/og-work.png",
        width: 1200,
        height: 630,
        alt: "Before and after trash bin cleaning examples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Before & After Cleaning Gallery",
    description: "See our professional trash bin cleaning transformations",
    images: ["https://bindriveshinine.com/twitter-work.png"],
  },
}

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
