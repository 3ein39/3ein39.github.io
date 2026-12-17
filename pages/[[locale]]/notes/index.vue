<template>
    <NotesShell :locale="locale" :content="content" :alternate-path="notesIndexPath(otherLocale)">
        <div class="max-w-3xl">
            <h1 class="text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">{{ content.notes.title }}</h1>
            <p :class="themeStyles.textMuted" class="mt-4 max-w-[60ch] text-lg leading-relaxed text-pretty">
                {{ content.notes.description }}
            </p>
        </div>

        <ol v-if="notes?.length" :class="themeStyles.divider" class="mt-12 border-t">
            <li v-for="note in notes" :key="note.path" :class="themeStyles.divider" class="border-b">
                <NuxtLink :to="notePath(locale, note.path)" :class="themeStyles.focusRing"
                    class="group grid gap-2 rounded-md py-7 focus:outline-none focus-visible:ring-2 sm:grid-cols-[11rem_minmax(0,1fr)_auto] sm:gap-8">
                    <time :datetime="note.date" :class="themeStyles.dataText" class="text-sm font-medium tabular-nums sm:pt-1.5">
                        {{ formatNoteDate(note.date, locale) }}
                    </time>
                    <span>
                        <span class="block text-2xl font-semibold tracking-[-0.02em] text-balance transition-colors group-hover:text-signal-ink">
                            {{ note.title }}
                        </span>
                        <span :class="themeStyles.textMuted" class="mt-2 block max-w-[62ch] leading-relaxed text-pretty">
                            {{ note.summary }}
                        </span>
                    </span>
                    <span :class="themeStyles.textMuted" class="text-sm sm:pt-1.5">
                        {{ content.notes.minutes.replace('{n}', String(readingMinutes(note.body))) }}
                    </span>
                </NuxtLink>
            </li>
        </ol>
        <p v-else :class="themeStyles.textMuted" class="mt-12 text-lg">{{ content.notes.empty }}</p>
    </NotesShell>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import NotesShell from '~/components/notes/NotesShell.vue'
import { resolveLocale, type Locale } from '~/constants/locales'
import { themeStyles } from '~/constants/theme'

definePageMeta({
    validate: (route) => isValidLocaleParam(route.params.locale),
})

const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const locale: Locale = resolveLocale(route.params.locale)
const otherLocale: Locale = locale === 'ar' ? 'en' : 'ar'
const content = computed(() => siteContent(locale))

const { data: notes } = await useAsyncData(`notes-${locale}`, () =>
    queryCollection('notes')
        .where('path', 'LIKE', `${notesFolder(locale)}%`)
        .where('draft', '=', false)
        .order('date', 'DESC')
        .all(),
)

const siteUrl = runtimeConfig.public.siteUrl.replace(/\/$/, '')
useSeoMeta({
    title: () => `${content.value.notes.title} | ${content.value.profile.name}`,
    description: () => content.value.notes.description,
    ogTitle: () => `${content.value.notes.title} | ${content.value.profile.name}`,
    ogDescription: () => content.value.notes.description,
    ogType: 'website',
})
useHead({
    link: [
        { rel: 'canonical', href: `${siteUrl}${notesIndexPath(locale)}` },
        { rel: 'alternate', hreflang: 'en', href: `${siteUrl}${notesIndexPath('en')}` },
        { rel: 'alternate', hreflang: 'ar', href: `${siteUrl}${notesIndexPath('ar')}` },
    ],
})
</script>
