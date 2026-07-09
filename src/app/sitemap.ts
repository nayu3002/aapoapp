import { MetadataRoute } from 'next'
import { services } from '@/lib/data/services'
import { industries } from '@/lib/data/industries'
import { portfolioProjects } from '@/lib/data/portfolio'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://aapoapp.com'

  // Core pages
  const routes = [
    '',
    '/services',
    '/industries',
    '/portfolio',
    '/about',
    '/blog',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // Dedicated landing pages (not part of dynamic service routes)
  const landingRoutes = [
    {
      url: `${baseUrl}/services/cold-email-growth-system`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
  ]

  // Dynamic Service pages
  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  // Dynamic Industry pages
  const industryRoutes = industries.map((industry) => ({
    url: `${baseUrl}/industries/${industry.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // Dynamic Portfolio pages
  const portfolioRoutes = portfolioProjects.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...routes, ...landingRoutes, ...serviceRoutes, ...industryRoutes, ...portfolioRoutes]
}
