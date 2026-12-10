import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { SiteNav } from "@/components/site-nav"
import { github, linkedIn, siteUrl } from "@/lib/profile"
import "./globals.css"

const description = "Shawn Hicks studies Mechanical Engineering and Artificial Intelligence at Western University. Explore his work in mechanical design, propulsion testing and embedded systems."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Shawn Hicks | Mechanical Engineering & AI", template: "%s | Shawn Hicks" },
  description,
  openGraph: { type: "website", siteName: "Shawn Hicks", locale: "en_CA", description },
  twitter: { card: "summary_large_image" },
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shawn Hicks",
  url: siteUrl,
  image: siteUrl + "/images/profile.png",
  sameAs: [github, linkedIn],
  affiliation: { "@type": "CollegeOrUniversity", name: "Western University" },
  homeLocation: { "@type": "Place", name: "Mississauga, Ontario, Canada" },
  knowsAbout: ["Mechanical engineering", "Artificial intelligence", "Instrumentation", "Mechanical design"],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={GeistSans.variable}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteNav />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  )
}
