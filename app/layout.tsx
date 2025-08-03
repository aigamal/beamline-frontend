import * as React from "react";
import '../styles/globals.css'

export const metadata = {
  title: 'Beamline - Satellite Broadcast Services for MENA TV Channels',
  description: 'Launch your TV channel in days with Beamline\'s managed satellite solutions. Expert bandwidth services for Nilesat, Arabsat across MENA region.',
  keywords: 'satellite broadcast, MENA TV channels, Nilesat, Arabsat, satellite bandwidth, uplink services, broadcast solutions',
  openGraph: {
    title: 'Beamline - Satellite Broadcast Services for MENA',
    description: 'Professional satellite solutions for TV broadcasters across the Middle East and North Africa.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beamline - Satellite Broadcast Services',
    description: 'Launch your TV channel in days with professional satellite solutions.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Beamline",
              "description": "Satellite broadcast and managed services provider for MENA TV channels",
              "url": "https://beamline.tv",
              "logo": "https://beamline.tv/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+971-4-567-8900",
                "contactType": "customer service",
                "areaServed": ["AE", "SA", "EG", "JO", "LB"],
                "availableLanguage": ["English", "Arabic"]
              },
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Dubai",
                "addressCountry": "AE"
              },
              "sameAs": [
                "https://linkedin.com/company/beamline",
                "https://twitter.com/beamline"
              ]
            })
          }}
        />
      </head>
      <body className="font-inter bg-gradient-dark text-gray-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}