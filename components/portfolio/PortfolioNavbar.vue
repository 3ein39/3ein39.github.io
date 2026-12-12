<template>
    <header class="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div :class="[themeStyles.glass, themeStyles.text]"
            class="glass mx-auto flex h-14 max-w-5xl items-center gap-2 rounded-full pe-2 ps-5 backdrop-blur-2xl backdrop-saturate-150">
            <a href="#top" :class="themeStyles.focusRing"
                class="shrink-0 rounded-full text-[15px] font-semibold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                @click="onAnchorClick($event, '#top')">
                {{ portfolio.profile.name }}
            </a>

            <nav class="mx-auto hidden items-center gap-1 md:flex" :aria-label="portfolio.palette.groups.navigate">
                <a v-for="item in navItems" :key="item.sectionId" :href="item.href"
                    :aria-current="isActive(item.sectionId) ? 'true' : undefined"
                    :class="[isActive(item.sectionId) ? themeStyles.text : themeStyles.navLink, themeStyles.focusRing]"
                    class="relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2"
                    @click="onAnchorClick($event, item.href)">
                    <motion.span v-if="isActive(item.sectionId)" layout-id="nav-active-pill"
                        :class="themeStyles.navActive" class="absolute inset-0 -z-10 rounded-full"
                        :transition="{ type: 'spring', stiffness: 380, damping: 32 }" />
                    {{ item.label }}
                </a>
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

                <PillButton size="sm" :theme-styles="themeStyles" :aria-label="portfolio.palette.title"
                    aria-haspopup="dialog" class="!px-3" @click="$emit('open-palette')">
                    <PhList :size="18" weight="bold" class="md:hidden" aria-hidden="true" />
                    <kbd class="hidden font-sans text-xs font-semibold md:inline">{{ shortcutLabel }}</kbd>
                </PillButton>
            </div>
        </div>
    </header>
</template>

<script setup>
import { motion } from 'motion-v'
import { PhFileText, PhList } from '@phosphor-icons/vue'
import LanguageToggle from './LanguageToggle.vue'
import PillButton from './PillButton.vue'
import ThemeToggle from './ThemeToggle.vue'

const props = defineProps({
    themeStyles: {
        type: Object,
        required: true,
    },
    portfolio: {
        type: Object,
        required: true,
    },
    navItems: {
        type: Array,
        required: true,
    },
    activeSection: {
        type: String,
        required: true,
    },
    resumeUrl: {
        type: String,
        required: true,
    },
    isDark: {
        type: Boolean,
        required: true,
    },
    locale: {
        type: String,
        required: true,
    },
    isLocaleSwitching: {
        type: Boolean,
        default: false,
    },
    shortcutLabel: {
        type: String,
        default: '⌘K',
    },
})

defineEmits(['toggle-theme', 'toggle-locale', 'open-palette'])

const { onAnchorClick } = useSmoothScroll()

const isActive = (sectionId) => sectionId === props.activeSection
</script>
