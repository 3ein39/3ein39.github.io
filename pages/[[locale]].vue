<template>
    <MotionConfig reduced-motion="user">
        <main :class="themeStyles.page" class="relative min-h-[100dvh] overflow-x-clip">
            <LayoutBackdrop :glow-class="themeStyles.backdrop" />

            <div v-if="pending && !portfolio"
                class="relative mx-auto flex min-h-[100dvh] w-full max-w-6xl items-center justify-center px-4">
                <p :class="themeStyles.textMuted" class="text-sm">Loading…</p>
            </div>

            <div v-else-if="portfolio"
                class="relative mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col px-4 pb-10 pt-24 sm:px-6 sm:pt-28 lg:px-8">
                <PortfolioNavbar :active-section="activeSection" :is-dark="isDark" :locale="locale"
                    :nav-items="portfolio.nav" :portfolio="portfolio" :resume-url="portfolio.links.resume"
                    :theme-styles="themeStyles" :is-locale-switching="isLocaleSwitching"
                    :shortcut-label="shortcutLabel" @toggle-locale="toggleLocale" @toggle-theme="toggleTheme"
                    @open-palette="isPaletteOpen = true" />

                <HeroSection :github-url="portfolio.links.github" :hero="portfolio.hero"
                    :highlights="portfolio.highlights" :linkedin-url="portfolio.links.linkedin"
                    :profile="portfolio.profile" :skills="portfolio.skills" :theme-styles="themeStyles"
                    :ui="portfolio.ui" />

                <ExperienceSection :experience="portfolio.experience" :section="portfolio.sections.experience"
                    :theme-styles="themeStyles" />

                <ProjectsSection :projects="portfolio.projects" :section="portfolio.sections.work"
                    :theme-styles="themeStyles" />

                <TestimonialsSection :recommendation="portfolio.recommendation"
                    :section="portfolio.sections.recommendations" :theme-styles="themeStyles" />

                <ContactSection :email-address="portfolio.links.email" :resume-url="portfolio.links.resume"
                    :section="portfolio.sections.contact" :theme-styles="themeStyles" :ui="portfolio.ui"
                    @copy-email="copyEmail(false)" />

                <PortfolioFooter :left-text="portfolio.footer.left" :palette-hint="portfolio.ui.paletteHint"
                    :shortcut-label="shortcutLabel" :theme-styles="themeStyles" @open-palette="isPaletteOpen = true" />
            </div>

            <ClientOnly>
                <CommandPalette v-if="portfolio" v-model:open="isPaletteOpen" :is-dark="isDark"
                    :links="portfolio.links" :locale="locale" :nav-items="portfolio.nav"
                    :strings="portfolio.palette" :theme-styles="themeStyles" @copy-email="copyEmail(true)"
                    @navigate="scrollTo" @toggle-locale="toggleLocale" @toggle-theme="toggleTheme()" />

                <AnimatePresence>
                    <motion.p v-if="toastMessage" key="toast" role="status" :class="themeStyles.glassStrong"
                        class="glass fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full px-5 py-2.5 text-sm font-medium backdrop-blur-2xl"
                        :initial="{ opacity: 0, y: 16, scale: 0.96 }" :animate="{ opacity: 1, y: 0, scale: 1 }"
                        :exit="{ opacity: 0, y: 8, scale: 0.98 }" :transition="{ type: 'spring', stiffness: 420, damping: 32 }">
                        {{ toastMessage }}
                    </motion.p>
                </AnimatePresence>
            </ClientOnly>
        </main>
    </MotionConfig>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { AnimatePresence, MotionConfig, motion } from 'motion-v'
import {
    DEFAULT_LOCALE,
    LOCALE_META,
    LOCALE_STORAGE_KEY,
    SUPPORTED_LOCALES,
    isSupportedLocale,
    localePath,
} from '~/constants/locales'
import CommandPalette from '~/components/portfolio/CommandPalette.vue'
import ContactSection from '~/components/portfolio/ContactSection.vue'
import ExperienceSection from '~/components/portfolio/ExperienceSection.vue'
import HeroSection from '~/components/portfolio/HeroSection.vue'
import LayoutBackdrop from '~/components/portfolio/LayoutBackdrop.vue'
import PortfolioFooter from '~/components/portfolio/PortfolioFooter.vue'
import PortfolioNavbar from '~/components/portfolio/PortfolioNavbar.vue'
import ProjectsSection from '~/components/portfolio/ProjectsSection.vue'
import TestimonialsSection from '~/components/portfolio/TestimonialsSection.vue'

definePageMeta({
    // `/` is the default locale; `/en` would duplicate it, so only other locales get a prefix.
    validate: (route) => {
        const routeLocale = route.params.locale
        return !routeLocale || (isSupportedLocale(routeLocale) && routeLocale !== DEFAULT_LOCALE)
    },
    // Keep the reader's scroll position when switching between `/` and `/ar/`.
    scrollToTop: false,
})

const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const portfolioController = usePortfolio()
const localeCookie = useCookie(LOCALE_STORAGE_KEY, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
})

const routeLocale = route.params.locale || DEFAULT_LOCALE

const { data: portfolio, pending } = await useAsyncData(
    `portfolio-${routeLocale}`,
    () => portfolioController.load(routeLocale),
)

const locale = computed(() => portfolio.value?.locale ?? routeLocale)
const isRtl = computed(() => locale.value === 'ar')

const siteBaseUrl = `${runtimeConfig.public.siteUrl.replace(/\/$/, '')}${runtimeConfig.app.baseURL.replace(/\/$/, '')}`
const absoluteLocaleUrl = (code) => `${siteBaseUrl}${localePath(code)}`

// Shared state so the theme survives the page remount when the locale route changes.
const theme = useState('portfolio-theme', () => 'dark')
const isLocaleSwitching = ref(false)
const activeSection = ref('top')
let sectionObserver

const isDark = computed(() => theme.value === 'dark')
// One cool-neutral palette with a single emerald accent. Every token carries both
// themes through Tailwind's `dark:` variant, so the server-rendered HTML is correct
// for either theme and the inline head script (nuxt.config.js) picks one before paint.
const themeStyles = {
    page: 'bg-[#f5f5f7] text-[#1d1d1f] dark:bg-black dark:text-[#f5f5f7]',
    text: 'text-[#1d1d1f] dark:text-[#f5f5f7]',
    surface: 'bg-white ring-1 ring-inset ring-black/[0.05] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_rgba(0,0,0,0.04)] dark:bg-[#111113] dark:ring-white/[0.07] dark:shadow-none',
    card: 'bg-[#f5f5f7] ring-1 ring-inset ring-black/[0.04] dark:bg-black/30 dark:ring-white/[0.06]',
    glass: 'bg-white/70 ring-1 ring-inset ring-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_32px_rgba(0,0,0,0.08)] dark:bg-[#1c1c1e]/70 dark:ring-white/[0.08] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_32px_rgba(0,0,0,0.45)]',
    glassStrong: 'bg-white/85 ring-1 ring-inset ring-black/[0.06] shadow-[0_32px_80px_rgba(0,0,0,0.18)] dark:bg-[#1c1c1e]/85 dark:ring-white/[0.1] dark:shadow-[0_32px_80px_rgba(0,0,0,0.6)]',
    scrim: 'bg-black/20 dark:bg-black/60',
    textMuted: 'text-[#6e6e73] dark:text-[#a1a1a6]',
    accentText: 'text-[#0b7a55] dark:text-[#6fd6a6]',
    accentBg: 'bg-[#0b7a55] dark:bg-[#6fd6a6]',
    accentSoft: 'bg-[#0b7a55]/[0.08] text-[#0b7a55] dark:bg-[#6fd6a6]/10 dark:text-[#6fd6a6]',
    gradientText: 'from-[#0b7a55] via-[#2a9d74] to-[#1d1d1f] dark:from-[#6fd6a6] dark:via-[#b6ecd3] dark:to-[#f5f5f7]',
    primaryButton: 'bg-[#0b7a55] text-white hover:bg-[#09684a] dark:bg-[#6fd6a6] dark:text-[#04130c] dark:hover:bg-[#8fe3bd]',
    secondaryButton: 'bg-black/[0.05] text-[#1d1d1f] hover:bg-black/[0.09] dark:bg-white/[0.08] dark:text-[#f5f5f7] dark:hover:bg-white/[0.14]',
    focusRing: 'focus-visible:ring-[#0b7a55]/60 focus-visible:ring-offset-[#f5f5f7] dark:focus-visible:ring-[#6fd6a6]/70 dark:focus-visible:ring-offset-black',
    navLink: 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:text-[#f5f5f7]',
    navActive: 'bg-black/[0.07] dark:bg-white/[0.12]',
    chip: 'bg-black/[0.045] text-[#424245] dark:bg-white/[0.07] dark:text-[#c7c7cc]',
    input: 'bg-white text-[#1d1d1f] ring-1 ring-inset ring-black/[0.08] placeholder:text-[#86868b] focus:ring-[#0b7a55]/50 dark:bg-[#111113] dark:text-[#f5f5f7] dark:ring-white/[0.1] dark:placeholder:text-[#8e8e93] dark:focus:ring-[#6fd6a6]/60',
    placeholder: 'placeholder:text-[#86868b] dark:placeholder:text-[#8e8e93]',
    divider: 'border-black/[0.08] dark:border-white/[0.08]',
    paletteActive: 'bg-black/[0.05] dark:bg-white/[0.08]',
    rail: 'bg-black/[0.08] dark:bg-white/[0.1]',
    dot: 'border-[#0b7a55] bg-[#f5f5f7] dark:border-[#6fd6a6] dark:bg-black',
    // Theme-dependent values used inside inline styles come from CSS variables (assets/css/main.css).
    spotlight: 'var(--spotlight)',
    backdrop: 'bg-[radial-gradient(60%_50%_at_50%_0%,rgba(11,122,85,0.08),transparent_70%)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgba(111,214,166,0.12),transparent_70%)]',
    contactGlow: 'bg-[radial-gradient(80%_70%_at_0%_0%,rgba(11,122,85,0.08),transparent_60%)] dark:bg-[radial-gradient(80%_70%_at_0%_0%,rgba(111,214,166,0.14),transparent_60%)]',
}

watch(
    portfolio,
    (content) => {
        if (!content) {
            return
        }

        portfolioController.syncPortfolio(content)

        // Share cards live in public/og/ (1200x630, one per locale).
        const ogImage = `${siteBaseUrl}/og/${content.locale}.png`

        useSeoMeta({
            title: content.seo.title,
            description: content.seo.description,
            author: content.profile.name,
            ogTitle: content.seo.ogTitle,
            ogDescription: content.seo.ogDescription,
            ogType: 'website',
            ogSiteName: content.profile.name,
            ogUrl: absoluteLocaleUrl(content.locale),
            ogLocale: LOCALE_META[content.locale]?.ogLocale,
            ogLocaleAlternate: SUPPORTED_LOCALES
                .filter((code) => code !== content.locale)
                .map((code) => LOCALE_META[code].ogLocale),
            ogImage,
            ogImageType: 'image/png',
            ogImageWidth: 1200,
            ogImageHeight: 630,
            ogImageAlt: content.seo.ogImageAlt,
            twitterCard: 'summary_large_image',
            twitterTitle: content.seo.ogTitle,
            twitterDescription: content.seo.ogDescription,
            twitterImage: ogImage,
            twitterImageAlt: content.seo.ogImageAlt,
        })

        useHead({
            htmlAttrs: {
                lang: content.locale,
                dir: content.dir,
            },
            link: [
                { rel: 'canonical', href: absoluteLocaleUrl(content.locale) },
                ...SUPPORTED_LOCALES.map((code) => ({
                    rel: 'alternate',
                    hreflang: code,
                    href: absoluteLocaleUrl(code),
                })),
                { rel: 'alternate', hreflang: 'x-default', href: absoluteLocaleUrl(DEFAULT_LOCALE) },
            ],
            meta: [
                // Matches the page background (themeStyles.page) for the browser UI.
                { name: 'theme-color', content: '#f5f5f7', media: '(prefers-color-scheme: light)' },
                { name: 'theme-color', content: '#000000', media: '(prefers-color-scheme: dark)' },
            ],
            script: [
                {
                    key: 'person-jsonld',
                    type: 'application/ld+json',
                    innerHTML: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Person',
                        name: content.profile.name,
                        jobTitle: content.seo.jobTitle,
                        description: content.seo.description,
                        url: absoluteLocaleUrl(content.locale),
                        image: content.profile.photoUrl,
                        email: `mailto:${content.links.email}`,
                        sameAs: [content.links.github, content.links.linkedin],
                    }),
                },
            ],
            bodyAttrs: {
                class: content.locale === 'ar' ? 'font-arabic' : '',
            },
        })
    },
    { immediate: true },
)

const applyTheme = (nextTheme) => {
    theme.value = nextTheme

    if (typeof document === 'undefined') {
        return
    }

    document.documentElement.style.colorScheme = nextTheme
    document.documentElement.classList.toggle('dark', nextTheme === 'dark')

    if (typeof localStorage !== 'undefined') {
        localStorage.setItem('hussein-portfolio-theme', nextTheme)
    }
}

// Grows the new theme as a circle from the toggle where the browser supports View Transitions.
const toggleTheme = (origin) => {
    const nextTheme = isDark.value ? 'light' : 'dark'
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!document.startViewTransition || prefersReducedMotion) {
        applyTheme(nextTheme)
        return
    }

    const x = origin?.x ?? window.innerWidth / 2
    const y = origin?.y ?? 0
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const root = document.documentElement

    root.classList.add('theme-transition')
    const transition = document.startViewTransition(async () => {
        applyTheme(nextTheme)
        await nextTick()
    })

    transition.ready.then(() => {
        root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 600, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
        )
    })
    transition.finished.finally(() => root.classList.remove('theme-transition'))
}

const isPaletteOpen = ref(false)
const shortcutLabel = ref('⌘K')
const toastMessage = ref('')
let toastTimer
const { scrollTo } = useSmoothScroll()

const showToast = (message) => {
    toastMessage.value = message
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
        toastMessage.value = ''
    }, 2000)
}

const copyEmail = async (withToast) => {
    try {
        await navigator.clipboard.writeText(portfolio.value.links.email)
        if (withToast) {
            showToast(portfolio.value.ui.copied)
        }
    } catch (error) {
        console.error('Failed to copy the email address.', error)
    }
}

const onGlobalKeydown = (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        isPaletteOpen.value = !isPaletteOpen.value
    }
}

const toggleLocale = async () => {
    if (isLocaleSwitching.value) {
        return
    }

    const currentIndex = SUPPORTED_LOCALES.indexOf(locale.value)
    const nextLocale = SUPPORTED_LOCALES[(currentIndex + 1) % SUPPORTED_LOCALES.length]
    const previousLocale = locale.value
    isLocaleSwitching.value = true

    try {
        portfolioController.persistLocale(nextLocale, localeCookie)
        await navigateTo(localePath(nextLocale))
    } catch (error) {
        portfolioController.persistLocale(previousLocale, localeCookie)
        console.error('Failed to switch portfolio locale.', error)
    } finally {
        isLocaleSwitching.value = false
    }
}

// The prerendered `/` is always English, so pick up a saved or browser-level
// Arabic preference on the client. An explicit locale URL (e.g. a shared
// `/ar/` link) always wins and becomes the saved preference.
const restorePreferredLocale = () => {
    const savedLocale = [localeCookie.value, localStorage.getItem(LOCALE_STORAGE_KEY)]
        .find((value) => isSupportedLocale(value))
    const browserLocale = navigator.language?.toLowerCase().startsWith('ar') ? 'ar' : undefined
    const preferredLocale = savedLocale ?? browserLocale ?? DEFAULT_LOCALE

    if (routeLocale === DEFAULT_LOCALE && preferredLocale !== DEFAULT_LOCALE) {
        return navigateTo(localePath(preferredLocale), { replace: true })
    }

    portfolioController.persistLocale(routeLocale, localeCookie)
}

const setupSectionObserver = () => {
    if (typeof document === 'undefined') {
        return
    }

    sectionObserver?.disconnect()

    sectionObserver = new IntersectionObserver(
        (entries) => {
            const visibleEntry = entries
                .filter((entry) => entry.isIntersecting)
                .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]

            if (visibleEntry?.target?.id) {
                activeSection.value = visibleEntry.target.id
            }
        },
        {
            threshold: [0.15, 0.3, 0.55],
            rootMargin: '-22% 0px -60% 0px',
        },
    )

    document.querySelectorAll('[data-section]').forEach((section) => {
        sectionObserver.observe(section)
    })
}

onMounted(() => {
    // The head script in nuxt.config.js has already applied the theme before first paint.
    theme.value = document.documentElement.classList.contains('dark') ? 'dark' : 'light'

    restorePreferredLocale()

    if (portfolio.value) {
        portfolioController.syncPortfolio(portfolio.value)
    }

    setupSectionObserver()

    const platform = navigator.userAgentData?.platform ?? navigator.platform ?? ''
    shortcutLabel.value = /mac|iphone|ipad/i.test(platform) ? '⌘K' : 'Ctrl K'
    window.addEventListener('keydown', onGlobalKeydown)
})

watch(portfolio, (content) => {
    if (content) {
        nextTick(() => setupSectionObserver())
    }
})

onBeforeUnmount(() => {
    sectionObserver?.disconnect()
    clearTimeout(toastTimer)
    window.removeEventListener('keydown', onGlobalKeydown)
})
</script>

<style scoped>
@media (prefers-reduced-motion: reduce) {
    * {
        scroll-behavior: auto !important;
    }
}
</style>
