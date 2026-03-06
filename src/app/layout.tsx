import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { profile } from "@/content/profile"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.fullName} | Portfolio`,
    template: `%s | ${profile.fullName}`,
  },
  description: profile.headline,
  alternates: { canonical: "/" },
  keywords: [
    "marketing",
    "comunicazione",
    "social media",
    "automation",
    "python",
    "portfolio",
  ],
  openGraph: {
    title: `${profile.fullName} | Portfolio`,
    description: profile.headline,
    type: "website",
    url: profile.siteUrl,
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} | Portfolio`,
    description: profile.headline,
    images: ["/og-image.svg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.role,
    email: profile.email,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
      addressCountry: "IT",
    },
    url: profile.siteUrl,
    sameAs: [profile.linkedinUrl, profile.githubUrl, profile.instagramUrl].filter(Boolean),
  }

  return (
    <html lang="it" className="scroll-smooth">
      <body className={`${inter.variable} ${mono.variable} min-h-screen flex flex-col`}>
        <script
          type="application/ld+json"
          // JSON-LD for SEO rich results.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
