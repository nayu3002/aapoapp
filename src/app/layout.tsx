import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import CustomCursor from '@/components/animations/CustomCursor'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'AapoApp — Digital Transformation Company',
    template: '%s — AapoApp',
  },
  description:
    'AapoApp helps businesses establish their digital presence, streamline operations, and scale with websites, custom software, AI, and automation.',
  keywords: [
    'digital transformation',
    'business websites',
    'custom software',
    'AI automation',
    'web development',
    'business automation',
    'workflow automation',
    'CRM setup',
    'growth systems',
  ],
  authors: [{ name: 'AapoApp', url: 'https://aapoapp.com' }],
  creator: 'AapoApp',
  openGraph: {
    title: 'AapoApp — Digital Transformation Company',
    description:
      'AapoApp helps businesses establish their digital presence, streamline operations, and scale with websites, custom software, AI, and automation.',
    url: 'https://aapoapp.com',
    siteName: 'AapoApp',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AapoApp — Digital Transformation Company',
    description:
      'Websites, custom software, AI and automation for growing businesses.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: { icon: '/favicon.ico' },
  alternates: {
    canonical: 'https://aapoapp.com',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AapoApp',
  url: 'https://aapoapp.com',
  email: 'nayan@aapoapp.com',
  description:
    'AapoApp is a digital transformation company that helps businesses establish their digital presence, streamline operations, and scale using websites, custom software, AI, and automation.',
  founder: {
    '@type': 'Person',
    name: 'Nayan Vaid',
  },
  sameAs: [
    'https://www.linkedin.com/in/nayanvaid/',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'nayan@aapoapp.com',
    contactType: 'customer service',
  },
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'AapoApp',
  url: 'https://aapoapp.com',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <CustomCursor />
        {children}

        {/* Google Analytics — replace GA_MEASUREMENT_ID with your actual ID */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>
      </body>
    </html>
  )
}
