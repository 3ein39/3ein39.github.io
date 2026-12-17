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
                    <PaletteTrigger :label="content.palette.search" :shortcut-label="shortcutLabel"
                        :theme-styles="themeStyles" @open="isPaletteOpen = true" />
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

        <ClientOnly>
            <CommandPalette v-model:open="isPaletteOpen" :is-dark="isDark" :links="content.links" :locale="locale"
                :nav-items="content.nav" :strings="content.palette" :notes="paletteNotes" :theme-styles="themeStyles"
                @copy-email="copyEmail" @navigate="goHome" @toggle-locale="navigateTo(alternatePath)"
                @toggle-theme="toggleTheme()" />
        </ClientOnly>
    </main>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import CommandPalette from '~/components/portfolio/CommandPalette.vue'
import type { PaletteNotes } from '~/components/portfolio/CommandPalette.vue'
import PaletteTrigger from '~/components/portfolio/PaletteTrigger.vue'
import ThemeToggle from '~/components/portfolio/ThemeToggle.vue'
import { LOCALE_META, LOCALE_STORAGE_KEY, SUPPORTED_LOCALES, localePath, type Locale } from '~/constants/locales'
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
const { isPaletteOpen, shortcutLabel } = useCommandPalette()

// Reading a note in a language counts as choosing it, so the home page won't
// redirect to the other language afterwards.
const localeCookie = useCookie(LOCALE_STORAGE_KEY, { maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
onMounted(() => {
    localeCookie.value = props.locale
})

const { data: publishedNotes } = await usePublishedNotes(props.locale)
const paletteNotes = computed<PaletteNotes>(() => ({
    label: props.content.notes.title,
    allLabel: props.content.notes.all,
    indexPath: notesIndexPath(props.locale),
    items: (publishedNotes.value ?? []).map((note) => ({
        title: note.title,
        summary: note.summary,
        to: notePath(props.locale, note.path),
    })),
}))

// Section links in the palette (#experience, …) lead back to that section on the home page.
const goHome = async (href: string): Promise<void> => {
    await navigateTo(href === '#top' ? localePath(props.locale) : `${localePath(props.locale)}${href}`)
}

const copyEmail = async (): Promise<void> => {
    try {
        await navigator.clipboard.writeText(props.content.links.email)
    } catch (error) {
        console.error('Failed to copy the email address.', error)
    }
}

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
