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
  title: 'AapoApp — AI Automation Agency',
  description:
    'We build AI systems and intelligent workflows that eliminate repetitive work and help businesses run automatically. Book a free 30-minute audit.',
  openGraph: {
    title: 'AapoApp — AI Automation Agency',
    description: 'AI systems that run your business while you focus on growing it.',
    url: 'https://aapoapp.com',
    siteName: 'AapoApp',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AapoApp — AI Automation Agency',
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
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
