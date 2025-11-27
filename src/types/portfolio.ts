export type ThemeMode = 'light' | 'dark'

export interface HeroAction {
  label: string
  href: string
  variant: 'primary' | 'secondary' | 'ghost'
  external?: boolean
}

export interface HeroProfile {
  name: string
  title: string
  description: string
  availability: string
  keywords: string[]
  actions: HeroAction[]
}

export interface Stat {
  label: string
  value: string
  description: string
  accent?: string
}

export type SkillLevel = 'Mastery' | 'Expert' | 'Advanced' | 'Core'

export interface SkillSet {
  area: string
  level: SkillLevel
  summary: string
  keywords: string[]
  focus: string
  proofPoints: string[]
}

export interface Experience {
  company: string
  role: string
  period: string
  summary: string
  techStack: string[]
  achievements: string[]
  outcome: string
}

export interface ProjectMetric {
  label: string
  value: string
  detail: string
}

export interface Project {
  title: string
  description: string
  highlights: string[]
  stack: string[]
  metrics: ProjectMetric[]
  domain: 'B2B' | 'B2C' | 'Internal' | 'R&D'
  repo?: string
  demo?: string
  status: string
}

export interface ImpactHighlight {
  title: string
  description: string
  badge: string
  metrics: ProjectMetric[]
}

export interface Certification {
  title: string
  issuer: string
  year: string
  focus: string
}

export interface ContactInfo {
  email: string
  location: string
  availability: string
  responseTime: string
  socials: { label: string; url: string; icon?: string }[]
  heroMessage: string
}

export interface PortfolioData {
  heroProfile: HeroProfile
  stats: Stat[]
  skillSets: SkillSet[]
  experiences: Experience[]
  projects: Project[]
  impactHighlights: ImpactHighlight[]
  certifications: Certification[]
  contact: ContactInfo
}

