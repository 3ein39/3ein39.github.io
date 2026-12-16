<template>
    <main :class="themeStyles.page" class="relative min-h-[100dvh] overflow-x-clip">
        <LayoutBackdrop :glow-class="themeStyles.backdrop" />

        <div class="relative mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col items-center justify-center px-6 text-center">
            <p :class="themeStyles.accentText" class="text-sm font-semibold tracking-wide">
                {{ isNotFound ? copy.eyebrow : copy.errorEyebrow }}
            </p>
            <h1 class="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                {{ isNotFound ? copy.title : copy.errorTitle }}
            </h1>
            <p :class="themeStyles.textMuted" class="mt-4 text-pretty text-base sm:text-lg">
                {{ isNotFound ? copy.message : copy.errorMessage }}
            </p>
            <div class="mt-8">
                <PillButton :theme-styles="themeStyles" variant="primary" size="lg" :href="homePath">
                    {{ copy.home }}
                </PillButton>
            </div>
        </div>
    </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { NuxtError } from '#app'
import { LOCALE_META, localePath, resolveLocale, type Locale } from '~/constants/locales'
import type { NotFoundCopy, PortfolioContent } from '~/types/portfolio'
import { themeStyles } from '~/constants/theme'
import LayoutBackdrop from '~/components/portfolio/LayoutBackdrop.vue'
import PillButton from '~/components/portfolio/PillButton.vue'
import en from '~/server/data/portfolio/en.json'
import ar from '~/server/data/portfolio/ar.json'

const props = defineProps<{
    error?: NuxtError | null
}>()

// Only the 404 copy is needed here; `satisfies` keeps it in line with the content type.
const CONTENT = {
    en: (en satisfies Pick<PortfolioContent, 'notFound'>).notFound,
    ar: (ar satisfies Pick<PortfolioContent, 'notFound'>).notFound,
} satisfies Record<Locale, NotFoundCopy>

// Pick the language from the first path segment: /ar/anything → Arabic, else English.
const route = useRoute()
const locale = computed(() => {
    const firstSegment = route.path.split('/').filter(Boolean)[0]
    return resolveLocale(firstSegment)
})

const copy = computed(() => CONTENT[locale.value])
const isNotFound = computed(() => !props.error || Number(props.error.statusCode) === 404)
const homePath = computed(() => localePath(locale.value))

useHead(() => ({
    title: copy.value.metaTitle,
    htmlAttrs: {
        lang: locale.value,
        dir: LOCALE_META[locale.value].dir,
    },
    bodyAttrs: {
        class: locale.value === 'ar' ? 'font-arabic' : '',
    },
    meta: [{ name: 'robots', content: 'noindex' }],
}))
</script>
