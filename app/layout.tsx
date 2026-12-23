import type React from "react"
import type { Metadata } from "next"
import { Space_Mono, Syne } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const _spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
})
const _syne = Syne({
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  variable: "--font-syne",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://shajar-portfolio.vercel.app"),
  title: "Shajar Ali — Blockchain Developer & Smart Contract Engineer",
  description:
    "Portfolio of Shajar Ali: Blockchain Developer specializing in secure Solidity smart contracts, DeFi protocols, RWA, and interactive Web3 interfaces.",
  openGraph: {
    type: "website",
    url: "https://shajar-portfolio.vercel.app",
    title: "Shajar Ali — Blockchain Developer & Smart Contract Engineer",
    description:
      "Blockchain Developer building secure Solidity smart contracts, DeFi protocols, RWA systems, and interactive Web3 interfaces.",
    siteName: "SHAJAR.WEB3",
    images: [
      {
        url: "/shajar-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Shajar Ali — Blockchain Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shajar Ali — Blockchain Developer & Smart Contract Engineer",
    description:
      "Blockchain Developer building secure Solidity smart contracts, DeFi protocols, RWA systems, and interactive Web3 interfaces.",
    images: ["/shajar-hero.jpg"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${_spaceMono.variable} ${_syne.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
