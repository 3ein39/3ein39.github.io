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

<script setup>
import { computed } from 'vue'
import { LOCALE_META, SUPPORTED_LOCALES, localePath, resolveLocale } from '~/constants/locales'
import { themeStyles } from '~/constants/theme'
import LayoutBackdrop from '~/components/portfolio/LayoutBackdrop.vue'
import PillButton from '~/components/portfolio/PillButton.vue'
import en from '~/server/data/portfolio/en.json'
import ar from '~/server/data/portfolio/ar.json'

const props = defineProps({
    error: {
        type: Object,
        default: null,
    },
})

const CONTENT = { en, ar }

// Pick the language from the first path segment: /ar/anything → Arabic, else English.
const route = useRoute()
const locale = computed(() => {
    const firstSegment = route.path.split('/').filter(Boolean)[0]
    return resolveLocale(SUPPORTED_LOCALES.includes(firstSegment) ? firstSegment : undefined)
})

const copy = computed(() => CONTENT[locale.value].notFound)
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
