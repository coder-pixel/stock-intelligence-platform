import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { StoreHydration } from "@/components/layout/store-hydration"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "MarketLens | Stock intelligence & research",
    template: "%s | MarketLens",
  },
  description: "A focused workspace for tracking Indian listed companies, reviewing market context, and organizing company research.",
  applicationName: "MarketLens",
  keywords: ["stock research", "market intelligence", "watchlists", "Indian equities"],
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#202a35" },
  ],
  colorScheme: "light dark",
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <StoreHydration />
        {children}
      </body>
    </html>
  )
}
