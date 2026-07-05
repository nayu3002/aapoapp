export interface PortfolioProject {
  slug: string
  title: string
  industry: string
  industrySlug: string
  serviceCategory: string
  serviceSlug: string
  shortOutcome: string
  challenge: string
  approach: string
  outcome: string
  technologies: string[]
  coverImage?: string
  featured: boolean
}

/**
 * Portfolio projects — add real projects here as they are completed.
 * Per PRD Ch.9: Never fabricate metrics. Use qualitative outcomes only
 * until measurable data exists.
 */
export const portfolioProjects: PortfolioProject[] = [
  // Add real projects here. Example structure:
  // {
  //   slug: 'example-project',
  //   title: 'Example Project Name',
  //   industry: 'Financial Advisors',
  //   industrySlug: 'financial-advisors',
  //   serviceCategory: 'Websites',
  //   serviceSlug: 'websites',
  //   shortOutcome: 'Professional website with automated lead capture',
  //   challenge: 'Describe the business challenge...',
  //   approach: 'Describe the solution approach...',
  //   outcome: 'Describe the business outcome achieved...',
  //   technologies: ['Next.js', 'TypeScript', 'Supabase'],
  //   featured: true,
  // },
]

export function getFeaturedProjects(): PortfolioProject[] {
  return portfolioProjects.filter((p) => p.featured)
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug)
}

export function getProjectsByService(serviceSlug: string): PortfolioProject[] {
  return portfolioProjects.filter((p) => p.serviceSlug === serviceSlug)
}

export function getProjectsByIndustry(industrySlug: string): PortfolioProject[] {
  return portfolioProjects.filter((p) => p.industrySlug === industrySlug)
}
