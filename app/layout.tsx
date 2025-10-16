import type React from "react"
import type { Metadata } from "next"
import { EB_Garamond } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-eb-garamond",
})

export const metadata: Metadata = {
  title: "m3 eyelash room - Premium Eyelash Salon in Kawasaki Noborito",
  description:
    "Experience premium eyelash extension services at m3 eyelash room in Kawasaki Noborito. Professional eyelash extensions, lash lift, and treatments in a sophisticated environment.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja">
      <body className={`font-sans ${ebGaramond.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
