export interface ServiceOffering {
  label: string
}

export interface ServiceBenefit {
  title: string
  description: string
}

export interface ServiceFaq {
  question: string
  answer: string
}

export interface Service {
  slug: string
  title: string
  headline: string
  subheadline: string
  icon: string
  valueProposition: string
  outcomes: string[]
  problems: string[]
  benefits: ServiceBenefit[]
  deliverables: string[]
  offerings: ServiceOffering[]
  faqs: ServiceFaq[]
  relatedSlugs: string[]
  primaryKeyword: string
  metaDescription: string
  nichePages?: { title: string; url: string }[]
}

export const services: Service[] = [
  // ─── 1. AI & Automation (PRIMARY) ───────────────────────────────────────────
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    headline: 'Remove Repetitive Work So Your Team Can Focus on What Matters',
    subheadline:
      'We build practical AI automation systems that connect your tools, reduce manual tasks, improve follow-up, and help your business run more efficiently.',
    icon: 'Zap',
    valueProposition:
      'We build practical automations that connect your tools, reduce manual tasks, and keep important workflows running reliably in the background.',
    outcomes: [
      'Time saved on manual tasks',
      'Fewer errors in routine processes',
      'Faster follow-up with leads and customers',
    ],
    problems: [
      'Our team spends hours on tasks that should be automated.',
      'We miss follow-ups because there is no system to handle them.',
      'Data has to be manually copied between our tools.',
    ],
    benefits: [
      {
        title: 'Practical automation, not AI for the sake of AI',
        description:
          'We only recommend automation where it creates genuine business value — time saved, errors reduced, or a better customer experience.',
      },
      {
        title: 'Works with your existing tools',
        description:
          "We integrate with the tools you already use — CRMs, email, WhatsApp, spreadsheets, and business software — so you don't need to change your workflow.",
      },
      {
        title: 'Monitored and maintained',
        description:
          'Automated systems need maintenance. We monitor every workflow we build and fix issues before they cause problems.',
      },
      {
        title: 'Transparent and understandable',
        description:
          'You will always understand what your automation does and why. No black boxes.',
      },
    ],
    deliverables: [
      'Automated workflow built and tested',
      'Integration with existing business tools',
      'Documentation of every automation step',
      'Testing on real business data',
      'Monitoring and error alerting',
      'Handover training',
      'Ongoing maintenance available',
    ],
    offerings: [
      { label: 'n8n Automation' },
      { label: 'Make Automation' },
      { label: 'AI Agents' },
      { label: 'CRM Automation' },
      { label: 'Workflow Automation' },
      { label: 'Email & WhatsApp Workflows' },
      { label: 'Lead Enrichment' },
      { label: 'Document Processing' },
      { label: 'Reporting Automation' },
      { label: 'Custom API Integrations' },
    ],
    faqs: [
      {
        question: 'How much does automation cost?',
        answer:
          'It depends on the complexity of your workflows and the number of tools involved. We start with a free discovery call to understand your processes and recommend the most valuable starting points.',
      },
      {
        question: 'Do I need to change my existing tools?',
        answer:
          'Usually not. We build automation that connects the tools you already use. In some cases we may recommend a better alternative, but only if it genuinely helps.',
      },
      {
        question: 'What if the automation breaks?',
        answer:
          'We monitor all systems we build and fix issues as part of our support. Every automation we build includes error handling and alerting.',
      },
      {
        question: 'Can you automate existing manual processes?',
        answer:
          'Yes. That is exactly what we do. We start by understanding your current workflow, identify what is worth automating, and build systems to handle it reliably.',
      },
      {
        question: 'Is this only for large businesses?',
        answer:
          'No. Even small teams benefit significantly from automating routine tasks. Some of the most valuable automations are simple ones that save 5–10 hours per week.',
      },
    ],
    relatedSlugs: ['growth-systems', 'websites', 'custom-software'],
    primaryKeyword: 'AI automation systems for businesses',
    metaDescription:
      'AapoApp builds practical AI automation systems — n8n, Make, AI agents, CRM automation, and workflow automation — to reduce manual work and help businesses operate more efficiently.',
    nichePages: [
      { title: 'AI Automation for Agencies', url: '/industries/agencies/automation' }
    ]
  },

  // ─── 2. Growth Systems (SECONDARY) ─────────────────────────────────────────
  {
    slug: 'growth-systems',
    title: 'Growth Systems',
    headline: 'Build the Infrastructure to Capture, Organise, and Follow Up With Leads',
    subheadline:
      'For businesses focused on sales and outbound, we set up cold email infrastructure, CRM pipelines, lead tracking, follow-up workflows, booking systems, and reporting dashboards.',
    icon: 'TrendingUp',
    valueProposition:
      'We set up the infrastructure to capture, organise, and follow up with leads.',
    outcomes: [
      'More qualified enquiries captured',
      'No leads falling through the gaps',
      'Automated follow-up that runs without manual effort',
    ],
    problems: [
      'We get leads but have no system to manage them.',
      'Follow-ups depend on whoever remembers to do them.',
      "We don't have a clear picture of our pipeline.",
    ],
    benefits: [
      {
        title: "A system that works even when you're busy",
        description:
          "Growth systems run in the background. Leads are captured, organised, and followed up automatically — without relying on anyone's memory.",
      },
      {
        title: 'One clear view of your pipeline',
        description:
          'See every enquiry, its status, and what action is needed. No more guessing what is happening with a potential client.',
      },
      {
        title: 'Consistent client experience from first contact',
        description:
          'Every enquiry receives a prompt, professional response. First impressions are built into the system.',
      },
    ],
    deliverables: [
      'CRM setup and configuration',
      'Lead capture forms and routing',
      'Automated follow-up sequences',
      'Appointment booking system',
      'Pipeline dashboard',
      'Analytics and reporting',
      'Team training and documentation',
    ],
    offerings: [
      { label: 'Cold Email Infrastructure' },
      { label: 'Cold Email Growth System' },
      { label: 'CRM Setup' },
      { label: 'Lead Capture' },
      { label: 'Lead Routing' },
      { label: 'Follow-up Automation' },
      { label: 'Appointment Workflows' },
      { label: 'Reply Management' },
      { label: 'Pipeline Reporting' },
      { label: 'Analytics Dashboards' },
    ],
    faqs: [
      {
        question: 'What CRM do you work with?',
        answer:
          'We work with multiple CRM platforms and recommend the best fit based on your business size, budget, and requirements.',
      },
      {
        question: 'How long does setup take?',
        answer:
          'A core CRM setup with lead capture and automated follow-up typically takes 2–4 weeks. More complex pipeline systems take longer.',
      },
      {
        question: 'Can this integrate with our existing website?',
        answer:
          'Yes. We connect lead capture forms on your website directly to the CRM and automation system.',
      },
      {
        question: 'Do we need cold email for this to work?',
        answer:
          'No. Growth systems work with any lead source — inbound enquiries, referrals, social media, or outbound outreach.',
      },
      {
        question: 'What if we already have a CRM?',
        answer:
          "We can audit your current setup, fix what isn't working, and add automation on top — without migrating everything to a new system.",
      },
    ],
    relatedSlugs: ['ai-automation', 'websites', 'custom-software'],
    primaryKeyword: 'CRM setup and lead management for small businesses',
    metaDescription:
      'AapoApp sets up growth systems — cold email infrastructure, CRM, lead capture, automated follow-up, and appointment workflows — for businesses that want to generate and manage more opportunities.',
  },

  // ─── 3. Websites & Landing Pages (SUPPORTING) ───────────────────────────────
  {
    slug: 'websites',
    title: 'Websites & Landing Pages',
    headline: 'Give Prospects a Clear, Credible Place to Understand and Contact Your Business',
    subheadline:
      'We build professional websites and landing pages for businesses that need trust, clarity, enquiry generation, and a stronger online presence.',
    icon: 'Globe',
    valueProposition:
      'We build websites and landing pages that help businesses earn trust and generate enquiries.',
    outcomes: [
      'Professional online presence',
      'Higher trust from potential clients',
      'More qualified enquiries',
    ],
    problems: [
      "We don't have a professional website.",
      "Our website doesn't reflect the quality of our business.",
      'We get visitors but very few enquiries.',
    ],
    benefits: [
      {
        title: 'Credibility that converts',
        description:
          'A professionally designed website builds trust before the first conversation. Visitors should feel confident about your business within seconds of arriving.',
      },
      {
        title: 'Built to generate enquiries',
        description:
          'Every page is designed with a clear purpose — to guide visitors toward contacting you. Not just to look good.',
      },
      {
        title: 'Fast, accessible, and SEO-ready',
        description:
          'We build websites that load fast, work on all devices, and are structured to perform well on search engines from day one.',
      },
      {
        title: 'Easy to manage',
        description:
          'You get a content management system that lets your team update content without needing a developer.',
      },
      {
        title: 'Maintained and supported',
        description:
          "We don't disappear after launch. Ongoing maintenance, updates, and support are available to keep your site running reliably.",
      },
    ],
    deliverables: [
      'Responsive design for all devices',
      'Content Management System (CMS)',
      'Contact forms with email delivery',
      'Google Analytics setup',
      'SEO foundations (metadata, sitemap, structured data)',
      'Performance optimisation (Core Web Vitals)',
      'Accessibility review',
      'Training and handover documentation',
      'Launch support',
    ],
    offerings: [
      { label: 'Business Websites' },
      { label: 'Landing Pages' },
      { label: 'Service Pages' },
      { label: 'Corporate Websites' },
      { label: 'E-commerce' },
      { label: 'Web Applications' },
    ],
    faqs: [
      {
        question: 'How much does a website cost?',
        answer:
          'Pricing depends on scope, complexity, and integrations required. We prefer to understand your goals first and then recommend the right solution. Every project begins with a free discovery call.',
      },
      {
        question: 'How long does a website take to build?',
        answer:
          'A business website typically takes 3–6 weeks from discovery to launch. More complex projects may take longer. We provide a clear timeline before starting.',
      },
      {
        question: 'Do you provide maintenance after launch?',
        answer:
          'Yes. We offer ongoing maintenance plans that cover updates, security, backups, and performance monitoring.',
      },
      {
        question: 'Who owns the website after it is launched?',
        answer:
          'You do. We hand over full ownership of the code, design files, and all assets at the end of every project.',
      },
      {
        question: 'Can you redesign or improve an existing website?',
        answer:
          'Yes. We can audit your current website and either redesign it entirely or improve specific areas based on your goals.',
      },
    ],
    relatedSlugs: ['ai-automation', 'growth-systems', 'custom-software'],
    primaryKeyword: 'business website and landing page design',
    metaDescription:
      'AapoApp builds professional websites and landing pages that help businesses earn trust and generate enquiries. Custom design, fast performance, SEO-ready, and fully supported.',
  },

  // ─── 4. Custom Software (ADVANCED / OPTIONAL) ───────────────────────────────
  {
    slug: 'custom-software',
    title: 'Custom Software',
    headline: 'Build Internal Tools When Spreadsheets and Off-the-Shelf Systems Stop Working',
    subheadline:
      'When automations and existing tools are not enough, we build dashboards, portals, admin panels, and internal tools around the way your business actually operates.',
    icon: 'Code',
    valueProposition:
      'We replace spreadsheets and manual processes with software built around your workflow.',
    outcomes: [
      'Centralised business operations',
      'Reduced manual work',
      'Better visibility across the business',
    ],
    problems: [
      'We manage everything in spreadsheets.',
      'Our team repeats the same manual tasks every day.',
      "Our tools don't talk to each other.",
    ],
    benefits: [
      {
        title: 'Built for your workflow, not a generic one',
        description:
          "Off-the-shelf software forces businesses to adapt to it. We build software that fits the way your team actually works.",
      },
      {
        title: 'One centralised platform',
        description:
          'Replace multiple disconnected tools with a single system that keeps your data, processes, and team aligned.',
      },
      {
        title: 'Scalable as you grow',
        description:
          'We design software with long-term scalability in mind. Adding new features, users, or business units should not require a rebuild.',
      },
      {
        title: 'Secure and maintainable',
        description:
          'Every system is built with security by default, clean architecture, and full documentation so it can be maintained confidently over time.',
      },
    ],
    deliverables: [
      'Custom web application or internal tool',
      'User authentication and role-based access',
      'Admin panel for management',
      'Database design and setup',
      'API integrations with existing tools',
      'Deployment to production',
      'Documentation and handover guide',
      'Post-launch support',
    ],
    offerings: [
      { label: 'Dashboards' },
      { label: 'Client Portals' },
      { label: 'Admin Panels' },
      { label: 'Internal Tools' },
      { label: 'Business Systems' },
      { label: 'Workflow Tools' },
      { label: 'SaaS MVPs' },
      { label: 'Custom Databases' },
    ],
    faqs: [
      {
        question: 'How much does custom software cost?',
        answer:
          'Cost depends on the complexity, integrations, and timeline. We recommend a discovery session first to understand your exact requirements before providing a proposal.',
      },
      {
        question: 'How long does development take?',
        answer:
          'A focused internal tool can be built in 4–8 weeks. More complex systems with multiple modules take longer. We provide a detailed project plan before starting.',
      },
      {
        question: 'Can we add features later?',
        answer:
          'Yes. We design every system with future expansion in mind. Adding new features, modules, or users is planned from the beginning.',
      },
      {
        question: 'Who owns the code?',
        answer:
          'You own the code, the database, and all intellectual property. We deliver complete ownership at the end of every project.',
      },
      {
        question: 'Can you improve an existing system?',
        answer:
          'Yes. We can review your current software, identify problems, and either refactor the existing system or build a better one alongside it.',
      },
    ],
    relatedSlugs: ['ai-automation', 'growth-systems', 'websites'],
    primaryKeyword: 'custom software development for businesses',
    metaDescription:
      'AapoApp builds custom software, dashboards, client portals, and internal tools designed around your specific business workflow. Scalable, secure, and fully documented.',
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
