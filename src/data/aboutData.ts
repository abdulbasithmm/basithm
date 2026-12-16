import { AboutContentConfig } from '../types';

/**
 * Centralized Hero Introduction & About Me Profile Configuration.
 *
 * Update any field, interest, category, experience, education, skill, goal,
 * achievement, or social profile here — HeroSection and AboutSection
 * automatically render all changes without editing component code.
 */
export const aboutContent: AboutContentConfig = {
  identity: {
    fullName: 'Abdul Basith MM',
    firstName: 'Abdul',
    accentName: 'Basith',
    suffixName: 'MM',
    shortName: 'Abdul Basith',
    alsoKnownAs: ['Basith MM', 'Abdul Basith', 'Basith'],
    brandName: 'Basith Frames',
    title: 'Entrepreneur, Businessman & Graphic Designer',
    roles: ['Entrepreneur', 'Businessman', 'Graphic Designer'],
    location: 'Kerala, India',
    website: 'https://basith-mm.vercel.app/',
    email: 'basithmm08@gmail.com',
    phone: '+91 94966 60968',
    phoneHref: 'tel:+919496660968',
    whatsappUrl:
      'https://wa.me/919496660968?text=Hi%20Basith!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
    portraitAlt:
      'Abdul Basith MM — Entrepreneur, Businessman and Graphic Designer from Kerala, India',
  },

  hero: {
    introLead: 'Abdul Basith MM is an',
    introRolesHighlight: 'entrepreneur, businessman, and graphic designer',
    introLocationHighlight: 'Kerala, India',
    introInterestsHighlight:
      'business, creative design, technology, and digital innovation',
    moreDetailsSummary:
      'Known as Basith MM and Abdul Basith, he builds visual identities, creative campaigns, and modern digital experiences through Basith Frames and independent ventures.',
    quickFacts: [
      {
        id: 'full-name',
        label: 'Full Name',
        value: 'Abdul Basith MM',
        highlight: 'primary',
      },
      {
        id: 'aka',
        label: 'Also Known As',
        value: 'Basith MM · Abdul Basith · Basith',
        highlight: 'accent',
      },
      {
        id: 'identity',
        label: 'Professional Identity',
        value: 'Entrepreneur, Businessman, Graphic Designer',
        highlight: 'default',
      },
      {
        id: 'location',
        label: 'Location',
        value: 'Kerala, India',
        highlight: 'default',
      },
      {
        id: 'focus-areas',
        label: 'Focus Areas',
        value: 'Business · Creative Design · Technology · Digital Innovation',
        highlight: 'default',
      },
      {
        id: 'studio',
        label: 'Creative Brand',
        value: 'Basith Frames',
        highlight: 'default',
      },
    ],
    primaryCtaLabel: 'Get Started',
    secondaryCtaLabel: 'Learn More',
    metrics: [
      { id: 'projects', label: 'Projects', value: '50+' },
      { id: 'delivery', label: 'Delivery', value: '100%' },
      { id: 'disciplines', label: 'Disciplines', value: '5+' },
    ],
    showcaseLabel: 'Showcase',
  },

  personalProfile: {
    eyebrow: 'Personal Profile',
    heading: 'Abdul Basith MM',
    details: [
      {
        id: 'full-name',
        label: 'Full Name',
        value: 'Abdul Basith MM',
        highlight: 'primary',
      },
      {
        id: 'also-known-as',
        label: 'Also Known As',
        value: 'Basith MM',
        highlight: 'accent',
      },
      {
        id: 'location',
        label: 'Location',
        value: 'Kerala, India',
        highlight: 'default',
      },
      {
        id: 'professional-identity',
        label: 'Professional Identity',
        value: 'Entrepreneur, Businessman, Graphic Designer',
        highlight: 'default',
      },
    ],
    interestsLabel: 'Interests',
    interests: [
      'Business',
      'Creative Design',
      'Technology',
      'Digital Innovation',
    ],
    introductionHeading: 'Personal Introduction',
    introduction: [
      'Abdul Basith MM is an entrepreneur, businessman, and graphic designer based in Kerala, India. Combining business thinking with visual craft, he focuses on building purposeful brands, clear visual communication, and forward-looking digital projects.',
      'Driven by curiosity across design, technology, and digital innovation, his ambition is to grow scalable creative ventures and deliver work that feels sharp, dependable, and distinct.',
    ],
    futureGoalsHeading: 'Ambitions & Direction',
    futureGoals: [
      {
        id: 'venture-growth',
        title: 'Build Creative & Digital Ventures',
        description:
          'Expand independent business initiatives that unite brand strategy, visual design, and practical digital products.',
      },
      {
        id: 'modern-craft',
        title: 'Advance Design & Technology Craft',
        description:
          'Continuously explore modern web tools, interactive motion systems, and digital innovation for high-impact projects.',
      },
    ],
    metrics: [
      { id: 'exp', label: 'Year Exp.', value: '0.5+' },
      { id: 'projects', label: 'Projects', value: '50+' },
      { id: 'delivery', label: 'Delivery', value: '100%' },
    ],
  },

  professionalProfile: {
    eyebrow: 'Professional Profile',
    heading: 'Disciplines & Expertise',
    lead: 'Structured around five core pillars spanning entrepreneurship, visual craft, and modern digital execution.',
    categories: [
      {
        id: 'entrepreneurship-business',
        index: '01',
        title: 'Entrepreneurship & Business',
        description:
          'Developing independent creative ventures, client partnerships, and brand-led commercial initiatives with practical strategy and disciplined execution.',
        focusAreas: ['Business Strategy', 'Brand Positioning', 'Client Partnerships'],
      },
      {
        id: 'graphic-design-visual-communication',
        index: '02',
        title: 'Graphic Design & Visual Communication',
        description:
          'Designing clear, recognizable brand identities, editorial posters, social campaigns, and print visuals crafted for clarity and immediate impact.',
        focusAreas: ['Brand Identity', 'Poster & Campaign Design', 'Print & Social Systems'],
        link: {
          label: 'View Design Archive',
          href: 'https://basith-design-nu.vercel.app/',
          openInSameTab: true,
        },
      },
      {
        id: 'creative-direction',
        index: '03',
        title: 'Creative Direction',
        description:
          'Guiding cohesive visual storytelling across motion graphics, video editing, event media, and multi-channel brand launches from concept to delivery.',
        focusAreas: ['Visual Storytelling', 'Motion Direction', 'Campaign Cohesion'],
      },
      {
        id: 'technology-digital-innovation',
        index: '04',
        title: 'Technology & Digital Innovation',
        description:
          'Adopting modern creative workflows, AI-assisted production tools, and interactive systems to solve real-world communication and business challenges.',
        focusAreas: ['Modern Workflows', 'Interactive Media', 'Digital Transformation'],
      },
      {
        id: 'web-development-digital-projects',
        index: '05',
        title: 'Web Development & Digital Projects',
        description:
          'Building fast, responsive portfolio websites, UI prototypes, and modern front-end experiences engineered for clean performance across devices.',
        focusAreas: ['UI Design', 'Responsive Front-End', 'Interactive Web Experiences'],
      },
    ],
    experience: [
      {
        id: 'basith-frames',
        period: '2024 – PRESENT',
        role: 'Entrepreneur, Businessman & Creative Director',
        organization: 'Basith Frames / Independent',
        summary:
          'Leading independent branding, graphic design, motion, and web projects for clients and creative ventures.',
      },
      {
        id: 'al-hidaya',
        period: '2025 – 2026',
        role: 'Motion Graphics, Graphic Design & Web Design',
        organization: 'Al Hidaya Islamic Academy, Kalamassery',
        summary:
          'Produced visual media systems, motion graphics, campaign posters, and web design assets.',
      },
      {
        id: 'freelance',
        period: '2021 – 2022',
        role: 'Graphic & Branding Designer',
        organization: 'Freelance Projects',
        summary:
          'Crafted custom identities, promotional artwork, and event stationery for independent clients.',
      },
    ],
    education: [
      {
        id: 'darul-huda',
        period: '2019 – 2026',
        degree: 'Bachelor’s Degree in Islamic Studies',
        institution: 'Darul Huda Islamic University',
      },
    ],
    skills: [
      {
        id: 'business-strategy',
        category: 'Business & Direction',
        items: ['Entrepreneurship', 'Brand Strategy', 'Creative Direction', 'Project Delivery'],
      },
      {
        id: 'design-motion',
        category: 'Design & Motion',
        items: ['Adobe Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro', 'DaVinci Resolve'],
      },
      {
        id: 'web-digital',
        category: 'Web & UI',
        items: ['Figma', 'React & TypeScript', 'Tailwind CSS', 'Responsive UI Design'],
      },
    ],
    achievements: [
      {
        id: 'project-milestone',
        title: '50+ Completed Creative & Digital Projects',
        detail: 'Delivered brand identities, posters, motion graphics, video edits, and web experiences with 100% completion.',
        year: 'Ongoing',
      },
      {
        id: 'brand-studio',
        title: 'Founded Basith Frames',
        detail: 'Built a dedicated personal creative studio uniting visual storytelling, graphic design, and modern web craft.',
        year: '2024',
      },
      {
        id: 'design-archive',
        title: 'Dedicated Graphic Design Archive',
        detail: 'Curated a live graphic design portfolio showcasing posters, branding, and visual communication systems.',
        year: '2025',
      },
    ],
    credentialsToolset: [
      'Entrepreneurship',
      'Business Strategy',
      'Graphic Design',
      'Creative Direction',
      'UI Design',
      'Web Development',
      'Adobe Photoshop',
      'Illustrator',
      'After Effects',
      'Premiere Pro',
      'DaVinci Resolve',
      'Brand Identities',
    ],
  },

  socialLinks: [
    {
      id: 'linkedin',
      platform: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/abdul-basith-mm',
      url: 'https://www.linkedin.com/in/abdul-basith-mm/',
      isVerifiedIdentity: true,
    },
    {
      id: 'instagram',
      platform: 'instagram',
      label: 'Instagram',
      handle: '@baz_ith_m2',
      url: 'https://www.instagram.com/baz_ith_m2/',
      isVerifiedIdentity: true,
    },
    {
      id: 'x',
      platform: 'x',
      label: 'X (Twitter)',
      handle: '@njanbasith',
      url: 'https://x.com/njanbasith',
      isVerifiedIdentity: true,
    },
    {
      id: 'whatsapp',
      platform: 'whatsapp',
      label: 'WhatsApp',
      handle: '+91 94966 60968',
      url: 'https://wa.me/919496660968?text=Hi%20Basith!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
      isVerifiedIdentity: false,
    },
    {
      id: 'design-site',
      platform: 'website',
      label: 'Design Site',
      handle: 'basith-design-nu.vercel.app',
      url: 'https://basith-design-nu.vercel.app/',
      isVerifiedIdentity: false,
      openInSameTab: true,
    },
  ],
};
