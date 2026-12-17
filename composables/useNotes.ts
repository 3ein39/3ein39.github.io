import englishContent from '~/server/data/portfolio/en.json'
import arabicContent from '~/server/data/portfolio/ar.json'
import type { PortfolioContent } from '~/types/portfolio'
import { localePath, type Locale } from '~/constants/locales'

// Notes are stored as content/notes/<locale>/<slug>.md, so their content path is
// /notes/<locale>/<slug>. On the site they live at /notes/<slug>/ and /ar/notes/<slug>/.
export const notesFolder = (locale: Locale): string => `/notes/${locale}/`

export const noteSlug = (contentPath: string): string => contentPath.split('/').filter(Boolean).pop() ?? ''

export const notesIndexPath = (locale: Locale): string => `${localePath(locale)}notes/`

export const notePath = (locale: Locale, contentPath: string): string =>
    `${notesIndexPath(locale)}${noteSlug(contentPath)}/`

// About 200 words a minute, counted from the parsed Markdown body.
export const readingMinutes = (body: unknown): number => {
    const text = JSON.stringify(body ?? '').replace(/"[a-z]+":/gi, ' ').replace(/[^\p{L}\p{N}\s]/gu, ' ')
    const words = text.split(/\s+/).filter(Boolean).length
    return Math.max(1, Math.round(words / 200))
}

export const formatNoteDate = (date: string, locale: Locale): string =>
    new Date(`${date}T12:00:00Z`).toLocaleDateString(locale === 'ar' ? 'ar-EG' : 'en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })

// The notes pages read the site copy (name, labels) straight from the bundled locale JSON.
export const siteContent = (locale: Locale): PortfolioContent =>
    (locale === 'ar' ? arabicContent : englishContent) as PortfolioContent

// `/` and `/ar/` style prefixes only: the default locale has no prefix.
export const isValidLocaleParam = (param: unknown): boolean => !param || param === 'ar'

export interface NoteSummary {
    path: string
    title: string
    summary: string
    date: string
}

// Every published note in a locale, newest first: the home page's latest notes and the
// command palette's notes group both read from this.
export const usePublishedNotes = (locale: Locale) =>
    useAsyncData(`published-notes-${locale}`, () =>
        queryCollection('notes')
            .where('path', 'LIKE', `${notesFolder(locale)}%`)
            .where('draft', '=', false)
            .order('date', 'DESC')
            .select('path', 'title', 'summary', 'date')
            .all(),
    )
