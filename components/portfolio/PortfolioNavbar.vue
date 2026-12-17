<template>
    <header :class="[themeStyles.bar, themeStyles.text]" class="fixed inset-x-0 top-0 z-50 backdrop-blur">
        <div class="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6 lg:px-8">
            <a href="#top" :class="themeStyles.focusRing"
                class="shrink-0 rounded-md text-[15px] font-semibold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                @click="onAnchorClick($event, '#top')">
                {{ portfolio.profile.name }}
            </a>

            <nav class="mx-auto hidden items-center gap-1 md:flex" :aria-label="portfolio.palette.groups.navigate">
                <a v-for="item in navItems" :key="item.sectionId" :href="item.href"
                    :aria-current="isActive(item.sectionId) ? 'true' : undefined"
                    :class="[isActive(item.sectionId) ? themeStyles.text : themeStyles.navLink, themeStyles.focusRing]"
                    class="relative rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2"
                    @click="onAnchorClick($event, item.href)">
                    <!-- The marker slides to the section in view. -->
                    <motion.span v-if="isActive(item.sectionId)" layout-id="nav-active-marker"
                        class="absolute inset-x-3.5 -bottom-[17px] h-0.5 bg-signal"
                        :transition="{ type: 'spring', stiffness: 380, damping: 32 }" />
                    {{ item.label }}
                </a>
                <NuxtLink :to="notesIndexPath(locale)" :class="[themeStyles.navLink, themeStyles.focusRing]"
                    class="rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2">
                    {{ portfolio.notes.title }}
                </NuxtLink>
            </nav>

            <div class="ms-auto flex items-center gap-1 md:ms-0">
                <PillButton :href="resumeUrl" external size="sm" :theme-styles="themeStyles" class="hidden sm:inline-flex">
                    <PhFileText :size="16" weight="bold" aria-hidden="true" />
                    {{ portfolio.ui.cvShort }}
                </PillButton>

                <LanguageToggle :aria-label="portfolio.ui.switchLanguage" :disabled="isLocaleSwitching"
                    :locale="locale" :theme-styles="themeStyles" @toggle="$emit('toggle-locale')" />

                <ThemeToggle :label="isDark ? portfolio.palette.themeToLight : portfolio.palette.themeToDark"
                    :theme-styles="themeStyles" @toggle="$emit('toggle-theme', $event)" />

                <PaletteTrigger :label="portfolio.palette.search" :shortcut-label="shortcutLabel"
                    :theme-styles="themeStyles" @open="$emit('open-palette')" />
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
import { motion } from 'motion-v'
import { PhFileText } from '@phosphor-icons/vue'
import LanguageToggle from './LanguageToggle.vue'
import PaletteTrigger from './PaletteTrigger.vue'
import PillButton from './PillButton.vue'
import ThemeToggle from './ThemeToggle.vue'
import type { Locale } from '~/constants/locales'
import type { ThemeStyles } from '~/constants/theme'
import type { NavItem, PortfolioContent } from '~/types/portfolio'

const props = withDefaults(defineProps<{
    themeStyles: ThemeStyles
    portfolio: PortfolioContent
    navItems: NavItem[]
    activeSection: string
    resumeUrl: string
    isDark: boolean
    locale: Locale
    isLocaleSwitching?: boolean
    shortcutLabel?: string
}>(), {
    isLocaleSwitching: false,
    shortcutLabel: '⌘K',
})

defineEmits<{
    'toggle-theme': [origin?: { x: number; y: number }]
    'toggle-locale': []
    'open-palette': []
}>()

const { onAnchorClick } = useSmoothScroll()

const isActive = (sectionId: string): boolean => sectionId === props.activeSection
</script>
