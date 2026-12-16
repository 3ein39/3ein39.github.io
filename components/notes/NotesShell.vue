<template>
    <main :class="themeStyles.page" class="relative min-h-[100dvh]">
        <header :class="[themeStyles.bar, themeStyles.text]" class="sticky top-0 z-50 backdrop-blur">
            <div class="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6 lg:px-8">
                <NuxtLink :to="localePath(locale)" :class="themeStyles.focusRing"
                    class="shrink-0 rounded-md text-[15px] font-semibold tracking-tight focus:outline-none focus-visible:ring-2">
                    {{ content.profile.name }}
                </NuxtLink>
                <NuxtLink :to="notesIndexPath(locale)" :class="[themeStyles.navLink, themeStyles.focusRing]"
                    class="ms-4 rounded-md px-2 py-1.5 text-sm font-medium focus:outline-none focus-visible:ring-2">
                    {{ content.notes.title }}
                </NuxtLink>

                <div class="ms-auto flex items-center gap-1">
                    <NuxtLink :to="alternatePath" :lang="otherLocale" :class="[themeStyles.secondaryButton, themeStyles.focusRing]"
                        class="inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">
                        {{ LOCALE_META[otherLocale].name }}
                    </NuxtLink>
                    <ThemeToggle :label="isDark ? content.palette.themeToLight : content.palette.themeToDark"
                        :theme-styles="themeStyles" @toggle="toggleTheme" />
                </div>
            </div>
            <!-- Reading progress: a CSS scroll-driven animation, so it costs no JavaScript. -->
            <div v-if="showProgress" aria-hidden="true" class="reading-progress h-0.5 origin-left bg-signal rtl:origin-right" />
        </header>

        <div class="mx-auto w-full max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8">
            <slot />
        </div>

        <footer :class="[themeStyles.textMuted, themeStyles.divider]"
            class="mx-auto max-w-6xl border-t px-4 py-8 text-sm sm:px-6 lg:px-8">
            {{ content.footer.left }}
        </footer>
    </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ThemeToggle from '~/components/portfolio/ThemeToggle.vue'
import { LOCALE_META, SUPPORTED_LOCALES, localePath, type Locale } from '~/constants/locales'
import { themeStyles } from '~/constants/theme'
import type { PortfolioContent } from '~/types/portfolio'

const props = withDefaults(defineProps<{
    locale: Locale
    content: PortfolioContent
    // Where the language link goes: the translated note, or the other notes index.
    alternatePath: string
    showProgress?: boolean
}>(), {
    showProgress: false,
})

const otherLocale = computed<Locale>(() => SUPPORTED_LOCALES.find((code) => code !== props.locale) ?? 'en')
const { isDark, toggleTheme } = useTheme()

useHead(() => ({
    htmlAttrs: { lang: props.locale, dir: LOCALE_META[props.locale].dir },
    bodyAttrs: { class: props.locale === 'ar' ? 'font-arabic' : '' },
}))
</script>

<style scoped>
.reading-progress {
    transform: scaleX(0);
}

@supports (animation-timeline: scroll()) {
    .reading-progress {
        animation: read linear both;
        animation-timeline: scroll(root);
    }
}

@keyframes read {
    to {
        transform: scaleX(1);
    }
}
</style>
