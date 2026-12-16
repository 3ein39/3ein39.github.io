import { computed, ref, type ComputedRef, type Ref } from 'vue'
import {
    DEFAULT_LOCALE,
    LOCALE_META,
    LOCALE_STORAGE_KEY,
    SUPPORTED_LOCALES,
    resolveLocale,
    type Locale,
    type LocaleMeta,
} from '~/constants/locales'
import { PortfolioService } from '~/services/portfolioService'
import type { PortfolioContent } from '~/types/portfolio'

export class PortfolioController {
    readonly service: PortfolioService
    readonly locale: Ref<Locale>
    readonly portfolio: Ref<PortfolioContent | null>
    readonly isLoading: Ref<boolean>
    readonly error: Ref<unknown>
    readonly isRtl: ComputedRef<boolean>
    readonly localeMeta: ComputedRef<LocaleMeta>

    constructor(service: PortfolioService = new PortfolioService()) {
        this.service = service
        this.locale = ref<Locale>(DEFAULT_LOCALE)
        this.portfolio = ref<PortfolioContent | null>(null)
        this.isLoading = ref(false)
        this.error = ref<unknown>(null)
        this.isRtl = computed(() => this.locale.value === 'ar')
        this.localeMeta = computed(() => LOCALE_META[this.locale.value] ?? LOCALE_META[DEFAULT_LOCALE])
    }

    syncPortfolio(data: PortfolioContent | null): void {
        this.portfolio.value = data
        this.locale.value = data?.locale ?? DEFAULT_LOCALE
        this.applyDocumentLocale()
    }

    async load(locale: unknown): Promise<PortfolioContent> {
        const nextLocale = resolveLocale(locale)
        this.isLoading.value = true
        this.error.value = null

        try {
            const data = await this.service.fetchByLocale(nextLocale)
            this.syncPortfolio(data)
            return data
        } catch (loadError) {
            this.error.value = loadError
            throw loadError
        } finally {
            this.isLoading.value = false
        }
    }

    async setLocale(locale: Locale): Promise<PortfolioContent> {
        if (locale === this.locale.value && this.portfolio.value) {
            return this.portfolio.value
        }

        return await this.load(locale)
    }

    async toggleLocale(): Promise<PortfolioContent> {
        const currentIndex = SUPPORTED_LOCALES.indexOf(this.locale.value)
        const nextLocale = SUPPORTED_LOCALES[(currentIndex + 1) % SUPPORTED_LOCALES.length] ?? DEFAULT_LOCALE
        return await this.setLocale(nextLocale)
    }

    applyDocumentLocale(): void {
        if (typeof document === 'undefined' || !this.portfolio.value) {
            return
        }

        const { locale, dir } = this.portfolio.value
        document.documentElement.lang = locale
        document.documentElement.dir = dir
    }

    persistLocale(locale: Locale, localeCookie?: Ref<string | null | undefined>): void {
        if (localeCookie) {
            localeCookie.value = locale
            return
        }

        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(LOCALE_STORAGE_KEY, locale)
        }
    }
}
