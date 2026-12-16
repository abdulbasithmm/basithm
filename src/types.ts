export interface WorkProject {
  id: string;
  title: string;
  category: string;
  tools: string;
  image: string;
  type: 'video' | 'design' | 'motion';
  description?: string;
  link?: string;
}

export interface ClientStory {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarBg?: string;
}

export interface StoreItem {
  id: string;
  title: string;
  price: string;
  priceNum: number;
  category: string;
  image: string;
  badge?: string;
  downloads?: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
  link?: string;
}

export interface ModalState {
  isOpen: boolean;
  type: 'project' | 'work' | 'recognition' | 'about' | 'services' | 'store' | 'testimonials' | 'contact' | null;
}

export type SocialPlatform = 'linkedin' | 'instagram' | 'x' | 'whatsapp' | 'website' | 'email';

export interface SocialProfileLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
  /** Include rel="me" for verified identity profiles */
  isVerifiedIdentity?: boolean;
  /** Open in same tab instead of new tab when explicitly desired */
  openInSameTab?: boolean;
}

export interface ProfileDetailField {
  id: string;
  label: string;
  value: string;
  highlight?: 'primary' | 'accent' | 'default';
}

export interface HeroMetric {
  id: string;
  label: string;
  value: string;
}

export interface ProfessionalCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  focusAreas: string[];
  link?: {
    label: string;
    href: string;
    openInSameTab?: boolean;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  summary?: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  year?: string;
}

export interface GoalItem {
  id: string;
  title: string;
  description: string;
}

export interface AboutContentConfig {
  identity: {
    fullName: string;
    firstName: string;
    accentName: string;
    suffixName: string;
    shortName: string;
    alsoKnownAs: string[];
    brandName: string;
    title: string;
    roles: string[];
    location: string;
    website: string;
    email: string;
    phone: string;
    phoneHref: string;
    whatsappUrl: string;
    portraitAlt: string;
  };
  hero: {
    introLead: string;
    introRolesHighlight: string;
    introLocationHighlight: string;
    introInterestsHighlight: string;
    moreDetailsSummary: string;
    quickFacts: ProfileDetailField[];
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    metrics: HeroMetric[];
    showcaseLabel: string;
  };
  personalProfile: {
    eyebrow: string;
    heading: string;
    details: ProfileDetailField[];
    interestsLabel: string;
    interests: string[];
    introductionHeading: string;
    introduction: string[];
    futureGoalsHeading: string;
    futureGoals: GoalItem[];
    metrics: HeroMetric[];
  };
  professionalProfile: {
    eyebrow: string;
    heading: string;
    lead: string;
    categories: ProfessionalCategory[];
    experience: ExperienceItem[];
    education: EducationItem[];
    skills: SkillGroup[];
    achievements: AchievementItem[];
    credentialsToolset: string[];
  };
  socialLinks: SocialProfileLink[];
}

