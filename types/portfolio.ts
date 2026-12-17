// Shape of the locale content in server/data/portfolio/{en,ar}.json.
// services/portfolioService.ts checks both files against this type at build time.

import type { Locale } from '~/constants/locales'

export type TextDirection = 'ltr' | 'rtl'

export interface Seo {
    title: string
    description: string
    ogTitle: string
    ogDescription: string
    ogImageAlt: string
    jobTitle: string
}

export interface Profile {
    name: string
    navSubtitle: string
    initials: string
    photoUrl: string
}

export interface Links {
    email: string
    linkedin: string
    github: string
    resume: string
}

export interface Hero {
    availability: string
    role: string
    bio: string
    ctaWork: string
    ctaContact: string
}

// Animated counter tiles in the hero. Empty in both locales today; the hero hides
// the row until entries are added.
export interface Highlight {
    from: number
    to: number
    prefix?: string
    suffix?: string
    label: string
    detail: string
}

export interface NavItem {
    label: string
    href: string
    sectionId: string
}

export interface SectionCopy {
    eyebrow: string
    title: string
    description: string
}

export interface Sections {
    experience: SectionCopy
    work: {
        eyebrow: string
        title: string
        githubLink: string
        githubProjectsUrl: string
        clickHint: string
        viewOnGithub: string
    }
    recommendations: SectionCopy & {
        sourceLabel: string
        linkedinLabel: string
        tags: string[]
    }
    contact: {
        eyebrow: string
        title: string
        intro: string
        resume: string
        formName: string
        formEmail: string
        formMessage: string
        formPlaceholder: string
        formSubmit: string
        formStatus: string
        emailSubject: string
        emailGreeting: string
    }
}

export interface ExperienceRole {
    title: string
    period: string
    highlights: string[]
}

export interface Experience {
    company: string
    location: string
    stack: string[]
    roles: ExperienceRole[]
}

export interface ProjectMetric {
    value: string
    label: string
}

export interface Project {
    title: string
    category: string
    summary: string
    stack: string[]
    metrics?: ProjectMetric[]
    githubUrl: string
}

export interface Recommendation {
    author: string
    role: string
    company: string
    date: string
    paragraphs: string[]
    // Optional avatar; falls back to initials derived from `author`.
    photoUrl?: string
    initials?: string
}

export interface UiCopy {
    downloadCv: string
    cvShort: string
    linkedin: string
    github: string
    switchLanguage: string
    copyEmail: string
    copied: string
    skillsLabel: string
    highlightsLabel: string
    paletteHint: string
    // The interactive seed field in the hero.
    seedCaption: string
    seedAngle: string
    seedReset: string
}

export interface PaletteCopy {
    search: string
    title: string
    placeholder: string
    empty: string
    groups: {
        navigate: string
        actions: string
        links: string
    }
    home: string
    themeToDark: string
    themeToLight: string
    switchLanguage: string
    copyEmail: string
    openResume: string
    openGithub: string
    openLinkedin: string
    sendEmail: string
    hintNavigate: string
    hintSelect: string
    hintClose: string
}

export interface NotesCopy {
    title: string
    description: string
    latest: string
    all: string
    back: string
    home: string
    // Contains `{n}`, replaced with the number of minutes.
    minutes: string
    empty: string
    onThisPage: string
}

export interface NotFoundCopy {
    eyebrow: string
    title: string
    message: string
    errorEyebrow: string
    errorTitle: string
    errorMessage: string
    home: string
    metaTitle: string
}

export interface PortfolioContent {
    locale: Locale
    dir: TextDirection
    seo: Seo
    profile: Profile
    links: Links
    hero: Hero
    highlights: Highlight[]
    skills: string[]
    nav: NavItem[]
    sections: Sections
    experience: Experience[]
    projects: Project[]
    recommendation: Recommendation
    footer: { left: string }
    ui: UiCopy
    palette: PaletteCopy
    notes: NotesCopy
    notFound: NotFoundCopy
}
