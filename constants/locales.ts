export const SUPPORTED_LOCALES = ['en', 'ar'] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'
export const LOCALE_STORAGE_KEY = 'hussein-portfolio-locale'

export interface LocaleMeta {
    label: string
    name: string
    dir: 'ltr' | 'rtl'
    ogLocale: string
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
    en: { label: 'EN', name: 'English', dir: 'ltr', ogLocale: 'en_US' },
    ar: { label: 'ع', name: 'العربية', dir: 'rtl', ogLocale: 'ar_EG' },
}

// The default locale lives at the site root; every other locale gets its own
// prerendered folder (e.g. /ar/) so static hosts can serve it directly.
export function localePath(locale: Locale): string {
    return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`
}

export function isSupportedLocale(locale: unknown): locale is Locale {
    return typeof locale === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(locale)
}

export function resolveLocale(locale: unknown): Locale {
    return isSupportedLocale(locale) ? locale : DEFAULT_LOCALE
}
