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
    default: 'AapoApp — AI Automation Systems for Growing Businesses',
    template: '%s — AapoApp',
  },
  description:
    'AapoApp builds AI automation systems, growth systems, websites, and custom software for businesses that want fewer manual tasks, faster follow-up, and better operational visibility.',
  keywords: [
    'AI automation systems',
    'business automation',
    'workflow automation',
    'n8n automation',
    'Make automation',
    'CRM automation',
    'lead follow-up automation',
    'cold email automation',
    'growth systems',
    'B2B outbound system',
    'business websites',
    'custom software',
  ],
  authors: [{ name: 'AapoApp', url: 'https://aapoapp.com' }],
  creator: 'AapoApp',
  openGraph: {
    title: 'AapoApp — AI Automation Systems for Growing Businesses',
    description:
      'AapoApp builds AI automation systems, growth systems, websites, and custom software for businesses that want fewer manual tasks, faster follow-up, and better operational visibility.',
    url: 'https://aapoapp.com',
    siteName: 'AapoApp',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AapoApp — AI Automation Systems for Growing Businesses',
    description:
      'Practical AI automation, growth systems, websites, and custom software for businesses that want to reduce manual work and improve follow-up.',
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
    'AapoApp builds practical AI automation systems, growth systems, websites, and custom software for businesses that want to reduce manual work, improve follow-up, and scale with reliable technology.',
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
