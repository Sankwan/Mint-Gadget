import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Mint Gadget - Modern Tech Store",
  description: "Discover the latest tech gadgets and accessories",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} min-h-screen bg-background font-sans antialiased`}>
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          {/* Add top padding to avoid content going under fixed navbar on non-home pages */}
          <main className="flex-1 pt-[3.5rem]">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
