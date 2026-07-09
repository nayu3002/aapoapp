export interface IndustryChallenge {
  problem: string
  solution: string
  serviceSlug: string
}

export interface IndustryWorkflowStep {
  step: string
  description: string
}

export interface IndustryFaq {
  question: string
  answer: string
}

export interface Industry {
  slug: string
  title: string
  headline: string
  subheadline: string
  overview: string
  challenges: IndustryChallenge[]
  workflow: IndustryWorkflowStep[]
  relevantServiceSlugs: string[]
  faqs: IndustryFaq[]
  primaryKeyword: string
  metaDescription: string
  nichePages?: { title: string; url: string }[]
}

export const industries: Industry[] = [
  {
    slug: 'financial-advisors',
    title: 'Financial Advisors',
    headline: 'Technology Solutions for Financial Advisors',
    subheadline:
      'Help clients find you, trust you, and work with you more efficiently.',
    overview:
      'Financial advisors operate in a trust-driven business where credibility, communication, and organisation are everything. A professional digital presence and well-designed client systems can meaningfully improve the quality of enquiries and the efficiency of client management.',
    challenges: [
      {
        problem: 'No professional website or outdated online presence',
        solution: 'Professional website with clear services, trust signals, and appointment booking',
        serviceSlug: 'websites',
      },
      {
        problem: 'Manual appointment booking via phone or WhatsApp',
        solution: 'Automated booking system integrated with calendar and CRM',
        serviceSlug: 'ai-automation',
      },
      {
        problem: 'Leads not followed up consistently',
        solution: 'CRM setup with automated follow-up sequences',
        serviceSlug: 'growth-systems',
      },
      {
        problem: 'Client communication scattered across email, WhatsApp, and calls',
        solution: 'Client portal with centralised communication and document sharing',
        serviceSlug: 'custom-software',
      },
    ],
    workflow: [
      { step: 'Enquiry', description: 'Visitor discovers you via website or referral' },
      { step: 'Capture', description: 'Contact form or WhatsApp leads into CRM automatically' },
      { step: 'Follow-up', description: 'Automated acknowledgement sent within minutes' },
      { step: 'Booking', description: 'Discovery call booked via integrated calendar' },
      { step: 'Onboarding', description: 'Client documents and KYC collected via secure portal' },
    ],
    relevantServiceSlugs: ['websites', 'growth-systems', 'ai-automation', 'custom-software'],
    faqs: [
      {
        question: 'Can you build a website that complies with financial regulations?',
        answer:
          'We build websites with proper disclaimers and structure, but you are responsible for ensuring compliance with SEBI or relevant regulatory requirements for your practice.',
      },
      {
        question: 'Can you integrate my website with booking software?',
        answer:
          'Yes. We integrate booking systems like Calendly or build custom appointment scheduling directly into your website.',
      },
      {
        question: 'Can you build a client portal for document sharing?',
        answer:
          'Yes. We build secure client portals where clients can submit documents, view updates, and communicate with your team.',
      },
    ],
    primaryKeyword: 'website for financial advisors',
    metaDescription:
      'AapoApp builds websites, CRM systems, and automation tools for financial advisors. Improve your online presence, capture more enquiries, and manage clients more efficiently.',
  },
  {
    slug: 'mutual-fund-distributors',
    title: 'Mutual Fund Distributors',
    headline: 'Technology Solutions for Mutual Fund Distributors',
    subheadline:
      'Build credibility online, educate potential investors, and streamline your client onboarding process.',
    overview:
      'Mutual fund distributors depend on trust, education, and consistent communication to grow their practice. A professional website that clearly explains your services, combined with systems that handle enquiries and client communication efficiently, can significantly improve your business operations.',
    challenges: [
      {
        problem: 'Potential clients cannot find or evaluate you online',
        solution: 'Professional website explaining MFD services with trust signals and FAQs',
        serviceSlug: 'websites',
      },
      {
        problem: 'SIP enquiries handled manually via phone or WhatsApp',
        solution: 'Enquiry forms integrated with CRM and automated follow-up',
        serviceSlug: 'growth-systems',
      },
      {
        problem: 'Client education requires repeated manual effort',
        solution: 'Content pages and automated email sequences for investor education',
        serviceSlug: 'ai-automation',
      },
      {
        problem: 'Document collection is slow and disorganised',
        solution: 'Secure document submission portal for KYC and account setup',
        serviceSlug: 'custom-software',
      },
    ],
    workflow: [
      { step: 'Discovery', description: 'Investor finds you via Google or referral' },
      { step: 'Education', description: 'Website explains your services and investment approach' },
      { step: 'Enquiry', description: 'SIP or investment enquiry captured in CRM' },
      { step: 'Follow-up', description: 'Automated response with next steps' },
      { step: 'Onboarding', description: 'KYC and documents collected via secure portal' },
    ],
    relevantServiceSlugs: ['websites', 'growth-systems', 'custom-software'],
    faqs: [
      {
        question: 'Can you build a website that explains SIP and mutual fund concepts simply?',
        answer:
          'Yes. We write content that explains financial concepts clearly for a non-technical audience.',
      },
      {
        question: 'Can you integrate the website with existing fund platforms?',
        answer:
          'It depends on the platform and its available APIs. We assess each integration during the discovery phase.',
      },
    ],
    primaryKeyword: 'website for mutual fund distributors',
    metaDescription:
      'AapoApp builds websites and client management systems for mutual fund distributors. Improve your online presence and streamline investor onboarding.',
  },
  {
    slug: 'insurance-advisors',
    title: 'Insurance Advisors',
    headline: 'Technology Solutions for Insurance Advisors',
    subheadline:
      'Capture more leads, automate renewals, and manage client relationships more efficiently.',
    overview:
      'Insurance advisors manage large client portfolios with recurring renewal cycles, constant communication, and a need for quick response to enquiries. The right technology can dramatically reduce the time spent on routine tasks while improving client service.',
    challenges: [
      {
        problem: 'No professional website or outdated online presence',
        solution: 'Professional website with service pages, trust signals, and quote request form',
        serviceSlug: 'websites',
      },
      {
        problem: 'Renewal reminders sent manually',
        solution: 'Automated renewal reminder system via WhatsApp and email',
        serviceSlug: 'ai-automation',
      },
      {
        problem: 'Lead follow-up inconsistent',
        solution: 'CRM with automated follow-up sequences',
        serviceSlug: 'growth-systems',
      },
      {
        problem: 'Client documents difficult to track',
        solution: 'Document management system for policies and KYC',
        serviceSlug: 'custom-software',
      },
    ],
    workflow: [
      { step: 'Lead', description: 'Enquiry captured via website or WhatsApp' },
      { step: 'CRM', description: 'Lead added to CRM with source and status' },
      { step: 'Follow-up', description: 'Automated follow-up until response or decision' },
      { step: 'Renewal', description: 'Automated reminder 30/15/7 days before renewal' },
      { step: 'Retention', description: 'Check-in messages to maintain client relationship' },
    ],
    relevantServiceSlugs: ['websites', 'ai-automation', 'growth-systems'],
    faqs: [
      {
        question: 'Can you build automated renewal reminders?',
        answer:
          'Yes. We build renewal reminder systems that automatically notify clients via WhatsApp or email at defined intervals before their policy renewal date.',
      },
      {
        question: 'Can you integrate with existing insurance software?',
        answer:
          'It depends on the software and available APIs. We assess this during the discovery phase.',
      },
    ],
    primaryKeyword: 'website and automation for insurance advisors',
    metaDescription:
      'AapoApp builds websites, renewal automation, and CRM systems for insurance advisors. Capture more leads and manage clients more efficiently.',
  },
  {
    slug: 'chartered-accountants',
    title: 'Chartered Accountants',
    headline: 'Technology Solutions for Chartered Accountants',
    subheadline:
      'Streamline client onboarding, document collection, and appointment management.',
    overview:
      'Chartered accountants and accounting firms manage complex client relationships involving sensitive documents, strict deadlines, and recurring work cycles. Technology that organises these workflows can save significant time during peak periods.',
    challenges: [
      {
        problem: 'Client document collection via email is slow and disorganised',
        solution: 'Secure client portal for document submission and tracking',
        serviceSlug: 'custom-software',
      },
      {
        problem: 'Appointment booking done manually',
        solution: 'Automated appointment booking integrated with calendar',
        serviceSlug: 'ai-automation',
      },
      {
        problem: 'No professional website communicating expertise',
        solution: 'Professional CA firm website with services, team, and contact',
        serviceSlug: 'websites',
      },
      {
        problem: 'Deadline tracking done in spreadsheets',
        solution: 'Internal deadline and task management system',
        serviceSlug: 'custom-software',
      },
    ],
    workflow: [
      { step: 'Enquiry', description: 'Potential client contacts via website or referral' },
      { step: 'Onboarding', description: 'Structured onboarding with document checklist' },
      { step: 'Documents', description: 'Client submits documents via secure portal' },
      { step: 'Work', description: 'Internal workflow tracks deadlines and progress' },
      { step: 'Delivery', description: 'Completed work delivered via portal with confirmation' },
    ],
    relevantServiceSlugs: ['websites', 'custom-software', 'ai-automation'],
    faqs: [
      {
        question: 'Can you build a secure document collection system?',
        answer:
          'Yes. We build client portals with secure file upload, organised by client and document type.',
      },
      {
        question: 'Can the system track filing deadlines?',
        answer:
          'Yes. We can build deadline tracking and automated reminder systems for GST, ITR, and other recurring filings.',
      },
    ],
    primaryKeyword: 'website and software for chartered accountants',
    metaDescription:
      'AapoApp builds websites, client portals, and document management systems for chartered accountants and CA firms.',
  },
  {
    slug: 'healthcare',
    title: 'Healthcare',
    headline: 'Technology Solutions for Clinics and Healthcare Practices',
    subheadline:
      'Improve patient experience with online booking, appointment reminders, and an accessible clinic website.',
    overview:
      'Clinics and healthcare practices benefit significantly from technology that reduces administrative load, improves patient communication, and creates a professional first impression. Every minute saved on administration is a minute available for patient care.',
    challenges: [
      {
        problem: 'Appointment booking still done via phone calls',
        solution: 'Online booking system integrated with clinic schedule',
        serviceSlug: 'ai-automation',
      },
      {
        problem: 'No professional website for the practice',
        solution: 'Clean, accessible clinic website with services, doctors, and booking',
        serviceSlug: 'websites',
      },
      {
        problem: 'Appointment reminders sent manually',
        solution: 'Automated patient reminder system via WhatsApp or SMS',
        serviceSlug: 'ai-automation',
      },
      {
        problem: 'Internal admin managed in spreadsheets',
        solution: 'Simple internal dashboard for patient and appointment tracking',
        serviceSlug: 'custom-software',
      },
    ],
    workflow: [
      { step: 'Discovery', description: 'Patient finds clinic via website or Google Maps' },
      { step: 'Booking', description: 'Appointment booked online without calling' },
      { step: 'Reminder', description: 'Automated reminder sent 24 hours before appointment' },
      { step: 'Visit', description: 'Patient arrives prepared, no manual paperwork chasing' },
      { step: 'Follow-up', description: 'Post-visit instructions or follow-up booking' },
    ],
    relevantServiceSlugs: ['websites', 'ai-automation', 'custom-software'],
    faqs: [
      {
        question: 'Can you build HIPAA or data-privacy compliant systems?',
        answer:
          'We build systems with data privacy in mind and follow best practices. For specific regulatory compliance, we recommend involving a qualified compliance advisor.',
      },
      {
        question: 'Can you integrate with existing clinic management software?',
        answer:
          'It depends on the software and available integrations. We assess this during discovery.',
      },
    ],
    primaryKeyword: 'website and software for clinics and healthcare practices',
    metaDescription:
      'AapoApp builds websites, online booking systems, and automation tools for clinics and healthcare practices.',
  },
  {
    slug: 'restaurants',
    title: 'Restaurants',
    headline: 'Technology Solutions for Restaurants',
    subheadline:
      'Attract more diners with a professional online presence, streamlined reservations, and digital menus.',
    overview:
      'Restaurants compete on first impressions. A professional website with an accessible digital menu, reservation system, and consistent online presence can meaningfully improve the number of bookings and walk-ins.',
    challenges: [
      {
        problem: 'No website or an outdated one that doesn\'t reflect the quality of the food',
        solution: 'Professional restaurant website with menu, photos, location, and booking',
        serviceSlug: 'websites',
      },
      {
        problem: 'Reservations managed manually via phone',
        solution: 'Online reservation system integrated with the website',
        serviceSlug: 'ai-automation',
      },
      {
        problem: 'Menu only available in person or on paper',
        solution: 'Digital menu accessible via QR code and online',
        serviceSlug: 'websites',
      },
      {
        problem: 'No system for customer feedback or repeat business',
        solution: 'Automated post-visit follow-up and loyalty communication',
        serviceSlug: 'ai-automation',
      },
    ],
    workflow: [
      { step: 'Discovery', description: 'Guest discovers restaurant via Google or social media' },
      { step: 'Menu', description: 'Menu viewed online — builds anticipation before arrival' },
      { step: 'Booking', description: 'Reservation made online without phone call' },
      { step: 'Confirmation', description: 'Automated booking confirmation via WhatsApp' },
      { step: 'Follow-up', description: 'Post-visit message encouraging review or return visit' },
    ],
    relevantServiceSlugs: ['websites', 'ai-automation'],
    faqs: [
      {
        question: 'Can you build a website with an online menu?',
        answer:
          'Yes. We build restaurant websites with digital menus that are easy to update without needing a developer.',
      },
      {
        question: 'Can you integrate online ordering?',
        answer:
          'Yes, depending on your requirements. We can integrate with existing ordering platforms or build a custom solution.',
      },
    ],
    primaryKeyword: 'website for restaurants',
    metaDescription:
      'AapoApp builds professional restaurant websites with digital menus, online reservations, and automated customer communication.',
  },
  {
    slug: 'agencies',
    title: 'Agencies',
    headline: 'Technology Solutions for Agencies',
    subheadline:
      'Improve client delivery with better project visibility, automated reporting, and internal tools built around the way your agency works.',
    overview:
      'Agencies manage multiple clients, projects, and deadlines simultaneously. Internal tools that improve visibility, reduce reporting time, and streamline client communication directly improve profitability and client satisfaction.',
    challenges: [
      {
        problem: 'Reporting takes hours every week per client',
        solution: 'Automated reporting workflows that pull from existing data sources',
        serviceSlug: 'ai-automation',
      },
      {
        problem: 'Clients don\'t have visibility into project progress',
        solution: 'Client portal with project status, files, and communication',
        serviceSlug: 'custom-software',
      },
      {
        problem: 'Project management spread across too many tools',
        solution: 'Internal dashboard centralising tasks, deadlines, and client status',
        serviceSlug: 'custom-software',
      },
      {
        problem: 'New client onboarding takes days',
        solution: 'Automated onboarding workflow triggered on contract signing',
        serviceSlug: 'ai-automation',
      },
    ],
    workflow: [
      { step: 'Enquiry', description: 'Lead captured via website or referral' },
      { step: 'Proposal', description: 'Discovery call → scope → proposal sent' },
      { step: 'Onboarding', description: 'Automated onboarding: workspace, CRM, welcome email' },
      { step: 'Delivery', description: 'Client portal for progress updates and approvals' },
      { step: 'Reporting', description: 'Automated reports delivered to clients weekly' },
    ],
    relevantServiceSlugs: ['custom-software', 'ai-automation', 'growth-systems'],
    faqs: [
      {
        question: 'Can you build a white-label client portal?',
        answer:
          'Yes. We build client portals that can be branded with your agency\'s identity.',
      },
      {
        question: 'Can you automate our reporting?',
        answer:
          'Yes. We build automation that pulls data from your tools and delivers formatted reports to clients on a schedule.',
      },
    ],
    primaryKeyword: 'client portal and automation for agencies',
    metaDescription:
      'AapoApp builds internal tools, client portals, and automation systems for agencies to improve project delivery and client communication.',
    nichePages: [
      { title: 'AI Automation for Agencies', url: '/industries/agencies/automation' }
    ]
  },
  {
    slug: 'startups',
    title: 'Startups',
    headline: 'Technology Solutions for Startups',
    subheadline:
      'Build your MVP, internal tools, and growth infrastructure with an engineering partner who understands business as well as technology.',
    overview:
      'Startups need technology that can move quickly without creating technical debt that slows future growth. The right engineering partner helps you build the right thing first, avoid expensive mistakes, and create a foundation that scales.',
    challenges: [
      {
        problem: 'Need to validate the product idea quickly',
        solution: 'Focused MVP development using the right technology for the goal',
        serviceSlug: 'custom-software',
      },
      {
        problem: 'Need a professional website before product is ready',
        solution: 'Launch page or marketing website with waitlist capture',
        serviceSlug: 'websites',
      },
      {
        problem: 'Manual operations slowing the team down',
        solution: 'Internal tools and automation to handle recurring work',
        serviceSlug: 'ai-automation',
      },
      {
        problem: 'No system to capture and convert leads',
        solution: 'CRM and lead capture infrastructure with automated follow-up',
        serviceSlug: 'growth-systems',
      },
    ],
    workflow: [
      { step: 'Discovery', description: 'Understand the product, users, and business model' },
      { step: 'Planning', description: 'Define MVP scope and technical architecture' },
      { step: 'Build', description: 'Develop iteratively with regular review points' },
      { step: 'Launch', description: 'Deploy to production with monitoring in place' },
      { step: 'Iterate', description: 'Improve based on user feedback and usage data' },
    ],
    relevantServiceSlugs: ['custom-software', 'websites', 'ai-automation', 'growth-systems'],
    faqs: [
      {
        question: 'Can you build an MVP quickly?',
        answer:
          'Yes. We focus MVP development on the core features required to validate the product idea. Speed and learning take priority over feature completeness.',
      },
      {
        question: 'Do you do equity deals?',
        answer:
          'We work on fixed-price projects. We do not take equity in lieu of payment.',
      },
      {
        question: 'Can you help us choose the right technology?',
        answer:
          'Yes. We recommend technology based on your specific goals, timeline, and long-term scalability requirements — not based on what is trending.',
      },
    ],
    primaryKeyword: 'MVP development and software for startups',
    metaDescription:
      'AapoApp builds MVPs, internal tools, and growth systems for startups. Focused engineering, practical technology choices, and long-term thinking.',
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing',
    headline: 'Technology Solutions for Manufacturing Businesses',
    subheadline:
      'Improve operations with internal dashboards, inventory tracking, and a professional business website.',
    overview:
      'Manufacturing businesses often operate with outdated internal systems or no digital infrastructure at all. The right technology can improve operational visibility, reduce errors in tracking, and open up new business channels through a professional online presence.',
    challenges: [
      {
        problem: 'No professional website to reach new customers or distributors',
        solution: 'Business website with product catalogue and enquiry form',
        serviceSlug: 'websites',
      },
      {
        problem: 'Inventory and production tracked in spreadsheets',
        solution: 'Custom inventory management dashboard',
        serviceSlug: 'custom-software',
      },
      {
        problem: 'Order management handled manually',
        solution: 'Order management system with status tracking',
        serviceSlug: 'custom-software',
      },
      {
        problem: 'No visibility into production status across departments',
        solution: 'Internal dashboard with live production and inventory data',
        serviceSlug: 'custom-software',
      },
    ],
    workflow: [
      { step: 'Enquiry', description: 'Distributor or buyer discovers via website' },
      { step: 'Quotation', description: 'Enquiry routed to sales team in CRM' },
      { step: 'Order', description: 'Order entered into management system' },
      { step: 'Production', description: 'Internal dashboard tracks production status' },
      { step: 'Dispatch', description: 'Automated dispatch notification to buyer' },
    ],
    relevantServiceSlugs: ['websites', 'custom-software', 'ai-automation'],
    faqs: [
      {
        question: 'Can you build a product catalogue for our website?',
        answer:
          'Yes. We build websites with organised product catalogues and enquiry forms for each product or category.',
      },
      {
        question: 'Can you integrate with ERP software?',
        answer:
          'It depends on the ERP and available APIs or export options. We assess this during discovery.',
      },
    ],
    primaryKeyword: 'website and software for manufacturing businesses',
    metaDescription:
      'AapoApp builds websites, dashboards, and internal tools for manufacturing businesses to improve operations and reach new customers.',
  },
  {
    slug: 'real-estate',
    title: 'Real Estate',
    headline: 'Technology Solutions for Real Estate Businesses',
    subheadline:
      'Build a professional property website, automate lead follow-up, and manage enquiries more efficiently.',
    overview:
      'Real estate agents and property businesses live and die by their ability to generate leads and follow up consistently. A professional website combined with lead capture and automated follow-up can meaningfully improve conversion from enquiry to meeting.',
    challenges: [
      {
        problem: 'No professional website to showcase properties and build credibility',
        solution: 'Real estate website with property listings, search, and enquiry forms',
        serviceSlug: 'websites',
      },
      {
        problem: 'Leads from multiple sources not tracked in one place',
        solution: 'CRM that captures leads from all sources automatically',
        serviceSlug: 'growth-systems',
      },
      {
        problem: 'Follow-up inconsistent across the team',
        solution: 'Automated follow-up sequences triggered on enquiry',
        serviceSlug: 'ai-automation',
      },
      {
        problem: 'Appointment scheduling done manually',
        solution: 'Integrated booking for property viewings',
        serviceSlug: 'ai-automation',
      },
    ],
    workflow: [
      { step: 'Discovery', description: 'Buyer or tenant finds listing via website or portal' },
      { step: 'Enquiry', description: 'Enquiry captured in CRM automatically' },
      { step: 'Follow-up', description: 'Automated follow-up within minutes' },
      { step: 'Viewing', description: 'Appointment booked via integrated scheduling' },
      { step: 'Nurture', description: 'Ongoing communication until decision is made' },
    ],
    relevantServiceSlugs: ['websites', 'growth-systems', 'ai-automation'],
    faqs: [
      {
        question: 'Can you build a property listing website?',
        answer:
          'Yes. We build real estate websites with property listings, search filters, enquiry forms, and CMS for updating listings.',
      },
      {
        question: 'Can you integrate with existing listing portals?',
        answer:
          'It depends on the portal and available integrations. We assess this during discovery.',
      },
    ],
    primaryKeyword: 'website for real estate agents and property businesses',
    metaDescription:
      'AapoApp builds websites, CRM systems, and automation tools for real estate businesses to improve lead capture and enquiry management.',
  },
]

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug)
}
