<template>
    <section v-if="notes.length" id="notes" data-section="notes" :class="themeStyles.divider"
        class="scroll-mt-28 border-t pt-10">
        <div class="flex flex-wrap items-baseline justify-between gap-4">
            <h2 class="text-2xl font-semibold tracking-[-0.02em]">{{ copy.latest }}</h2>
            <NuxtLink :to="notesIndexPath(locale)" :class="[themeStyles.accentText, themeStyles.focusRing]"
                class="rounded-md text-sm font-medium underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2">
                {{ copy.all }}
            </NuxtLink>
        </div>

        <ul class="mt-6 grid gap-4 md:grid-cols-2">
            <li v-for="note in notes" :key="note.path">
                <NuxtLink :to="notePath(locale, note.path)" :class="[themeStyles.surface, themeStyles.focusRing]"
                    class="group flex h-full flex-col rounded-[10px] p-6 transition-shadow hover:ring-signal/50 focus:outline-none focus-visible:ring-2">
                    <time :datetime="note.date" :class="themeStyles.dataText" class="text-sm font-medium tabular-nums">
                        {{ formatNoteDate(note.date, locale) }}
                    </time>
                    <span class="mt-2 text-xl font-semibold tracking-[-0.02em] text-balance group-hover:text-signal">
                        {{ note.title }}
                    </span>
                    <span :class="themeStyles.textMuted" class="mt-2 leading-relaxed text-pretty">{{ note.summary }}</span>
                </NuxtLink>
            </li>
        </ul>
    </section>
</template>

<script setup lang="ts">
import type { Locale } from '~/constants/locales'
import type { ThemeStyles } from '~/constants/theme'
import type { NotesCopy } from '~/types/portfolio'

export interface NoteSummary {
    path: string
    title: string
    summary: string
    date: string
}

defineProps<{
    themeStyles: ThemeStyles
    locale: Locale
    copy: NotesCopy
    notes: NoteSummary[]
}>()
</script>
