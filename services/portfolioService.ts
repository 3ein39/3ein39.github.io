import { resolveLocale, type Locale } from '~/constants/locales'
import type { PortfolioContent } from '~/types/portfolio'
import englishPortfolio from '~/server/data/portfolio/en.json'
import arabicPortfolio from '~/server/data/portfolio/ar.json'

// `satisfies` makes the build fail if either JSON file drifts from PortfolioContent.
// The JSON import types `locale` and `dir` as plain strings, hence the casts.
const bundledPortfolios = {
    en: englishPortfolio as PortfolioContent,
    ar: arabicPortfolio as PortfolioContent,
} satisfies Record<Locale, PortfolioContent>

englishPortfolio satisfies Omit<PortfolioContent, 'locale' | 'dir'>
arabicPortfolio satisfies Omit<PortfolioContent, 'locale' | 'dir'>

type JsonFetcher = (url: string, options: { responseType: 'json' }) => Promise<unknown>

function isPortfolioPayload(data: unknown): data is PortfolioContent {
    if (!data || typeof data !== 'object') {
        return false
    }

    const payload = data as Partial<PortfolioContent>
    return Boolean(
        payload.locale
        && payload.seo?.title
        && payload.links?.resume
        && payload.profile?.name
        && payload.hero?.bio
        && payload.sections?.experience
        && payload.sections?.work
        && payload.sections?.recommendations
        && payload.sections?.contact
        && Array.isArray(payload.highlights)
        && payload.palette?.groups
        && Array.isArray(payload.experience)
        && Array.isArray(payload.projects),
    )
}

export class PortfolioService {
    resolveEndpoint(locale: unknown): string {
        const config = useRuntimeConfig()
        const base = config.app.baseURL || '/'
        const normalizedBase = base.endsWith('/') ? base : `${base}/`
        return `${normalizedBase}api/portfolio/${resolveLocale(locale)}`
    }

    async fetchByLocale(locale: unknown): Promise<PortfolioContent> {
        const normalizedLocale = resolveLocale(locale)
        const endpoint = this.resolveEndpoint(locale)
        // One plain signature for both fetchers: Nitro's typed-route inference on the
        // union of the two hits TypeScript's recursion limit.
        const fetcher: JsonFetcher = import.meta.server
            ? (useRequestFetch() as unknown as JsonFetcher)
            : ($fetch as unknown as JsonFetcher)

        try {
            // Static hosts can serve the extensionless API files as
            // application/octet-stream, which ofetch would otherwise return as a Blob.
            const data = await fetcher(endpoint, { responseType: 'json' })

            if (!isPortfolioPayload(data)) {
                throw new Error(`Portfolio endpoint returned invalid ${normalizedLocale} data`)
            }

            return data
        } catch (error) {
            if (import.meta.client) {
                console.warn(
                    `Falling back to bundled ${normalizedLocale} portfolio data after the locale request failed.`,
                    error,
                )
            }

            return bundledPortfolios[normalizedLocale]
        }
    }
}
