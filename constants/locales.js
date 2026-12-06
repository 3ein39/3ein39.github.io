export const SUPPORTED_LOCALES = ['en', 'ar']
export const DEFAULT_LOCALE = 'en'
export const LOCALE_STORAGE_KEY = 'hussein-portfolio-locale'

export const LOCALE_META = {
    en: { label: 'EN', name: 'English', dir: 'ltr', ogLocale: 'en_US' },
    ar: { label: 'ع', name: 'العربية', dir: 'rtl', ogLocale: 'ar_EG' },
}

// The default locale lives at the site root; every other locale gets its own
// prerendered folder (e.g. /ar/) so static hosts can serve it directly.
export function localePath(locale) {
    return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`
}

export function isSupportedLocale(locale) {
    return SUPPORTED_LOCALES.includes(locale)
}

export function resolveLocale(locale) {
    return isSupportedLocale(locale) ? locale : DEFAULT_LOCALE
}
