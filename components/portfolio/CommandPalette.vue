<template>
    <Teleport to="body">
        <AnimatePresence>
            <motion.div v-if="open" key="command-palette" :class="themeStyles.text"
                class="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]"
                :initial="{ opacity: 0 }" :animate="{ opacity: 1 }" :exit="{ opacity: 0 }"
                :transition="{ duration: 0.18 }">
                <div :class="themeStyles.scrim" class="absolute inset-0" aria-hidden="true"
                    @click="close" />

                <motion.div role="dialog" aria-modal="true" :aria-label="strings.title"
                    :class="themeStyles.floating"
                    class="relative w-full max-w-xl overflow-hidden rounded-xl"
                    :initial="{ opacity: 0, scale: 0.96, y: -12 }" :animate="{ opacity: 1, scale: 1, y: 0 }"
                    :transition="{ type: 'spring', stiffness: 420, damping: 34 }" @keydown="onKeydown">
                    <div :class="themeStyles.divider" class="flex items-center gap-3 border-b px-5">
                        <PhMagnifyingGlass :size="18" weight="bold" :class="themeStyles.textMuted" aria-hidden="true" />
                        <input ref="input" v-model="query" type="text" role="combobox" aria-expanded="true"
                            aria-autocomplete="list" aria-controls="command-palette-list"
                            :aria-activedescendant="activeItem?.id" :placeholder="strings.placeholder"
                            :aria-label="strings.placeholder" autocomplete="off" spellcheck="false"
                            :class="themeStyles.placeholder"
                            class="h-14 w-full bg-transparent text-base outline-none">
                        <kbd :class="themeStyles.chip"
                            class="hidden rounded-md px-1.5 py-0.5 font-sans text-[11px] font-semibold sm:inline">Esc</kbd>
                    </div>

                    <ul id="command-palette-list" ref="list" role="listbox" :aria-label="strings.title"
                        class="max-h-[min(60vh,26rem)] overflow-y-auto overscroll-contain p-2">
                        <template v-for="group in groups" :key="group.key">
                            <li role="presentation" :class="themeStyles.textMuted"
                                class="px-3 pb-1.5 pt-3 text-xs font-semibold">
                                {{ group.label }}
                            </li>
                            <li v-for="item in group.items" :id="item.id" :key="item.id" role="option"
                                :aria-selected="item.id === activeItem?.id"
                                :class="item.id === activeItem?.id ? themeStyles.paletteActive : ''"
                                class="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[15px]"
                                @click="run(item)" @pointermove="activeIndex = item.index">
                                <component :is="item.icon" :size="18" weight="bold" aria-hidden="true"
                                    :class="item.id === activeItem?.id ? themeStyles.accentText : themeStyles.textMuted" />
                                <span class="flex-1 truncate" :lang="item.lang">{{ item.label }}</span>
                                <PhArrowUpRight v-if="item.external" :size="14" weight="bold"
                                    :class="themeStyles.textMuted" class="rtl:-scale-x-100" aria-hidden="true" />
                            </li>
                        </template>
                        <li v-if="!flatItems.length" :class="themeStyles.textMuted" class="px-3 py-10 text-center text-sm">
                            {{ strings.empty }}
                        </li>
                    </ul>

                    <div :class="[themeStyles.divider, themeStyles.textMuted]"
                        class="hidden items-center gap-4 border-t px-5 py-2.5 text-xs sm:flex">
                        <span class="inline-flex items-center gap-1.5">
                            <kbd :class="themeStyles.chip" class="rounded px-1 font-sans">↑</kbd>
                            <kbd :class="themeStyles.chip" class="rounded px-1 font-sans">↓</kbd>
                            {{ strings.hintNavigate }}
                        </span>
                        <span class="inline-flex items-center gap-1.5">
                            <kbd :class="themeStyles.chip" class="rounded px-1 font-sans">↵</kbd>
                            {{ strings.hintSelect }}
                        </span>
                        <span class="inline-flex items-center gap-1.5">
                            <kbd :class="themeStyles.chip" class="rounded px-1 font-sans">Esc</kbd>
                            {{ strings.hintClose }}
                        </span>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import type { Component } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import {
    PhArrowUpRight,
    PhBriefcase,
    PhCopy,
    PhEnvelopeSimple,
    PhFileText,
    PhGithubLogo,
    PhHouse,
    PhLinkedinLogo,
    PhMagnifyingGlass,
    PhMoon,
    PhNotePencil,
    PhPaperPlaneTilt,
    PhQuotes,
    PhSquaresFour,
    PhSun,
    PhTranslate,
} from '@phosphor-icons/vue'
import { LOCALE_META, SUPPORTED_LOCALES } from '~/constants/locales'
import type { Locale } from '~/constants/locales'
import type { ThemeStyles } from '~/constants/theme'
import type { Links, NavItem, PaletteCopy } from '~/types/portfolio'

// The notes group: a link to all notes plus one entry per note, so typing a word finds an article.
export interface PaletteNotes {
    label: string
    allLabel: string
    indexPath: string
    items: { title: string; summary: string; to: string }[]
}

const props = defineProps<{
    open: boolean
    themeStyles: ThemeStyles
    strings: PaletteCopy
    navItems: NavItem[]
    links: Links
    isDark: boolean
    locale: Locale
    notes?: PaletteNotes
}>()

const emit = defineEmits<{
    'update:open': [value: boolean]
    navigate: [href: string]
    'toggle-theme': []
    'toggle-locale': []
    'copy-email': []
}>()

const input = ref<HTMLInputElement | null>(null)
const list = ref<HTMLElement | null>(null)
const query = ref('')
const activeIndex = ref(0)
let returnFocusTo: HTMLElement | null = null

const SECTION_ICONS: Record<string, Component> = {
    experience: PhBriefcase,
    projects: PhSquaresFour,
    testimonials: PhQuotes,
    contact: PhEnvelopeSimple,
}

const nextLocale = computed(() => {
    const currentIndex = SUPPORTED_LOCALES.indexOf(props.locale)
    return SUPPORTED_LOCALES[(currentIndex + 1) % SUPPORTED_LOCALES.length]
})

interface PaletteItem {
    id: string
    label: string
    icon: Component
    keywords: string
    lang?: Locale
    run?: () => void
    href?: string
    external?: boolean
    // An in-site route, opened with the router.
    to?: string
}

interface PaletteGroup {
    key: string
    label: string
    items: PaletteItem[]
}

// English keywords keep search working the same way in every locale.
const allGroups = computed<PaletteGroup[]>(() => [
    {
        key: 'navigate',
        label: props.strings.groups.navigate,
        items: [
            { id: 'go-top', label: props.strings.home, icon: PhHouse, keywords: 'home top', run: () => emit('navigate', '#top') },
            ...props.navItems.map((item) => ({
                id: `go-${item.sectionId}`,
                label: item.label,
                icon: SECTION_ICONS[item.sectionId] ?? PhSquaresFour,
                keywords: item.sectionId,
                run: () => emit('navigate', item.href),
            })),
        ],
    },
    ...(props.notes
        ? [{
            key: 'notes',
            label: props.notes.label,
            items: [
                { id: 'go-notes', label: props.notes.allLabel, icon: PhNotePencil, keywords: 'notes blog writing articles posts', to: props.notes.indexPath },
                ...props.notes.items.map((note) => ({
                    id: `note-${note.to}`,
                    label: note.title,
                    icon: PhFileText,
                    keywords: `note blog article ${note.summary}`,
                    to: note.to,
                })),
            ],
        }]
        : []),
    {
        key: 'actions',
        label: props.strings.groups.actions,
        items: [
            {
                id: 'toggle-theme',
                label: props.isDark ? props.strings.themeToLight : props.strings.themeToDark,
                icon: props.isDark ? PhSun : PhMoon,
                keywords: 'theme dark light mode appearance',
                run: () => emit('toggle-theme'),
            },
            {
                id: 'toggle-locale',
                label: props.strings.switchLanguage,
                lang: nextLocale.value,
                icon: PhTranslate,
                keywords: `language locale ${LOCALE_META[nextLocale.value]?.name ?? ''} english arabic`,
                run: () => emit('toggle-locale'),
            },
            { id: 'copy-email', label: props.strings.copyEmail, icon: PhCopy, keywords: 'copy email clipboard', run: () => emit('copy-email') },
        ],
    },
    {
        key: 'links',
        label: props.strings.groups.links,
        items: [
            { id: 'open-resume', label: props.strings.openResume, icon: PhFileText, keywords: 'cv resume download', href: props.links.resume, external: true },
            { id: 'open-github', label: props.strings.openGithub, icon: PhGithubLogo, keywords: 'github code repositories', href: props.links.github, external: true },
            { id: 'open-linkedin', label: props.strings.openLinkedin, icon: PhLinkedinLogo, keywords: 'linkedin profile', href: props.links.linkedin, external: true },
            { id: 'send-email', label: props.strings.sendEmail, icon: PhPaperPlaneTilt, keywords: 'email mail contact', href: `mailto:${props.links.email}` },
        ],
    },
])

const groups = computed(() => {
    const term = query.value.trim().toLowerCase()
    let index = 0

    return allGroups.value
        .map((group) => ({
            ...group,
            items: group.items
                .filter((item) => !term || `${item.label} ${item.keywords}`.toLowerCase().includes(term))
                .map((item) => ({ ...item, index: index++ })),
        }))
        .filter((group) => group.items.length)
})

const flatItems = computed(() => groups.value.flatMap((group) => group.items))
const activeItem = computed(() => flatItems.value[activeIndex.value])

watch(query, () => {
    activeIndex.value = 0
})

watch(() => props.open, async (isOpen: boolean) => {
    if (typeof document === 'undefined') {
        return
    }

    document.documentElement.style.overflow = isOpen ? 'hidden' : ''

    if (isOpen) {
        returnFocusTo = document.activeElement as HTMLElement | null
        query.value = ''
        activeIndex.value = 0
        await nextTick()
        input.value?.focus()
        return
    }

    returnFocusTo?.focus?.()
    returnFocusTo = null
})

const close = () => emit('update:open', false)

const run = async (item: PaletteItem): Promise<void> => {
    close()
    await nextTick()

    if (item.to) {
        await navigateTo(item.to)
        return
    }

    if (item.href) {
        if (item.external) {
            window.open(item.href, '_blank', 'noopener,noreferrer')
        } else {
            window.location.href = item.href
        }
        return
    }

    item.run?.()
}

const scrollActiveIntoView = () => {
    nextTick(() => {
        list.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
    })
}

const onKeydown = (event: KeyboardEvent): void => {
    const count = flatItems.value.length

    if (event.key === 'Escape') {
        event.preventDefault()
        close()
    } else if (event.key === 'ArrowDown' && count) {
        event.preventDefault()
        activeIndex.value = (activeIndex.value + 1) % count
        scrollActiveIntoView()
    } else if (event.key === 'ArrowUp' && count) {
        event.preventDefault()
        activeIndex.value = (activeIndex.value - 1 + count) % count
        scrollActiveIntoView()
    } else if (event.key === 'Enter' && activeItem.value) {
        event.preventDefault()
        run(activeItem.value)
    } else if (event.key === 'Tab') {
        // The input is the only focus stop; options are reached with the arrow keys.
        event.preventDefault()
    }
}
</script>
