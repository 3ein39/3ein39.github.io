<template>
    <NotesShell v-if="note" :locale="locale" :content="content" :alternate-path="alternatePath" show-progress>
        <article class="mx-auto max-w-[42rem]">
            <NuxtLink :to="notesIndexPath(locale)" :class="[themeStyles.accentText, themeStyles.focusRing]"
                class="rounded-md text-sm font-medium underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2">
                {{ content.notes.back }}
            </NuxtLink>

            <h1 class="mt-6 text-[clamp(2.25rem,5.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-balance">
                {{ note.title }}
            </h1>
            <p :class="themeStyles.textMuted" class="mt-5 text-xl leading-relaxed text-pretty">{{ note.summary }}</p>

            <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <time :datetime="note.date" :class="themeStyles.dataText" class="font-medium tabular-nums">
                    {{ formatNoteDate(note.date, locale) }}
                </time>
                <span :class="themeStyles.textMuted">{{ content.notes.minutes.replace('{n}', String(readingMinutes(note.body))) }}</span>
                <ul class="flex flex-wrap gap-1.5">
                    <li v-for="tag in note.tags" :key="tag" :class="themeStyles.chip" class="rounded px-2 py-0.5 text-xs font-medium">
                        {{ tag }}
                    </li>
                </ul>
            </div>

            <ContentRenderer :value="note" class="note-body mt-10" />

            <p :class="themeStyles.divider" class="mt-16 border-t pt-8">
                <NuxtLink :to="notesIndexPath(locale)" :class="[themeStyles.accentText, themeStyles.focusRing]"
                    class="rounded-md font-medium underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2">
                    {{ content.notes.back }}
                </NuxtLink>
            </p>
        </article>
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
const slug = String(route.params.slug)
const content = computed(() => siteContent(locale))

const { data } = await useAsyncData(`note-${locale}-${slug}`, async () => {
    const [current, translation] = await Promise.all([
        queryCollection('notes').path(`${notesFolder(locale)}${slug}`).first(),
        queryCollection('notes').path(`${notesFolder(otherLocale)}${slug}`).first(),
    ])
    return { current, hasTranslation: Boolean(translation && !translation.draft) }
})

const note = computed(() => (data.value?.current && !data.value.current.draft ? data.value.current : null))

if (!note.value) {
    throw createError({ statusCode: 404, statusMessage: 'Note not found', fatal: true })
}

// The language link goes to the translated note when there is one, otherwise to the other notes index.
const alternatePath = computed(() =>
    data.value?.hasTranslation ? notePath(otherLocale, `${notesFolder(otherLocale)}${slug}`) : notesIndexPath(otherLocale),
)

const siteUrl = runtimeConfig.public.siteUrl.replace(/\/$/, '')
const canonical = `${siteUrl}${notePath(locale, slug)}`
useSeoMeta({
    title: () => `${note.value?.title} | ${content.value.profile.name}`,
    description: () => note.value?.summary,
    ogTitle: () => note.value?.title,
    ogDescription: () => note.value?.summary,
    ogType: 'article',
    ogUrl: canonical,
    articlePublishedTime: () => note.value?.date,
    twitterCard: 'summary',
})
useHead(() => ({
    link: [
        { rel: 'canonical', href: canonical },
        ...(data.value?.hasTranslation
            ? [
                { rel: 'alternate', hreflang: locale, href: canonical },
                { rel: 'alternate', hreflang: otherLocale, href: `${siteUrl}${notePath(otherLocale, slug)}` },
            ]
            : []),
    ],
}))
</script>

<style scoped>
/* Long-form typography for Markdown output. Lines stay under ~70 characters. */
:deep(.note-body > p) {
    margin-top: 1.25rem;
    font-size: 1.125rem;
    line-height: 1.75;
    color: rgb(var(--c-ink) / 0.88);
}

:deep(.note-body > h2) {
    margin-top: 3.25rem;
    font-size: 1.75rem;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.025em;
    color: rgb(var(--c-ink));
}

:deep(.note-body > h2 a) {
    color: inherit;
    text-decoration: none;
}

:deep(.note-body > h3) {
    margin-top: 2.25rem;
    font-size: 1.3rem;
    font-weight: 600;
    color: rgb(var(--c-ink));
}

:deep(.note-body > p a),
:deep(.note-body li a) {
    color: rgb(var(--c-signal-ink));
    text-decoration: underline;
    text-underline-offset: 4px;
}

:deep(.note-body strong) {
    font-weight: 600;
    color: rgb(var(--c-ink));
}

:deep(.note-body > ul),
:deep(.note-body > ol) {
    margin-top: 1.25rem;
    padding-inline-start: 1.4rem;
    font-size: 1.125rem;
    line-height: 1.75;
    color: rgb(var(--c-ink) / 0.88);
}

:deep(.note-body > ul) {
    list-style: disc;
}

:deep(.note-body > ol) {
    list-style: decimal;
}

:deep(.note-body li + li) {
    margin-top: 0.5rem;
}

:deep(.note-body li::marker) {
    color: rgb(var(--c-pollen));
}

:deep(.note-body :not(pre) > code) {
    border-radius: 4px;
    background: rgb(var(--c-ink) / 0.07);
    padding: 0.1em 0.35em;
    font-size: 0.9em;
}

:deep(.note-body > pre) {
    margin-top: 1.5rem;
    overflow-x: auto;
    border-radius: 10px;
    background: rgb(var(--c-raised));
    box-shadow: inset 0 0 0 1px rgb(var(--c-line));
    padding: 1.1rem 1.25rem;
    font-size: 0.9rem;
    line-height: 1.6;
    direction: ltr;
    text-align: left;
}

:deep(.note-body > table) {
    display: block;
    margin-top: 1.5rem;
    max-width: 100%;
    overflow-x: auto;
    border-collapse: collapse;
    font-size: 1rem;
}

:deep(.note-body th),
:deep(.note-body td) {
    border-bottom: 1px solid rgb(var(--c-line));
    padding-block: 0.6rem;
    padding-inline-end: 1.25rem;
    text-align: start;
    vertical-align: top;
}

:deep(.note-body th) {
    font-weight: 600;
    color: rgb(var(--c-ink));
}

:deep(.note-body td) {
    color: rgb(var(--c-ink) / 0.88);
    font-variant-numeric: tabular-nums;
}

:deep(.note-body > blockquote) {
    margin-top: 1.5rem;
    border-inline-start: 2px solid rgb(var(--c-coral));
    padding-inline-start: 1.25rem;
}
</style>
