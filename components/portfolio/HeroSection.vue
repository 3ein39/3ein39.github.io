<template>
    <section id="top" data-section="top"
        class="grid scroll-mt-28 items-center gap-12 pt-6 sm:pt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
            <p :class="themeStyles.textMuted" class="flex items-center gap-2.5 text-sm">
                <span class="h-2 w-2 rounded-full bg-pollen" aria-hidden="true" />
                {{ hero.availability }}
            </p>

            <h1 class="mt-6 text-[clamp(3rem,7.5vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                {{ profile.name }}
            </h1>

            <p class="mt-5 text-xl font-medium tracking-tight text-balance sm:text-2xl">{{ hero.role }}</p>

            <p :class="themeStyles.textMuted" class="mt-5 max-w-[60ch] text-lg leading-relaxed text-pretty">
                {{ hero.bio }}
            </p>

            <div class="mt-9 flex flex-wrap items-center gap-3">
                <PillButton href="#projects" variant="primary" size="lg" :theme-styles="themeStyles"
                    @click="onAnchorClick($event, '#projects')">
                    {{ hero.ctaWork }}
                </PillButton>
                <PillButton href="#contact" size="lg" :theme-styles="themeStyles"
                    @click="onAnchorClick($event, '#contact')">
                    {{ hero.ctaContact }}
                </PillButton>
                <span class="flex gap-2">
                    <PillButton :href="linkedinUrl" external variant="icon" size="lg" :theme-styles="themeStyles"
                        :aria-label="ui.linkedin" :title="ui.linkedin">
                        <PhLinkedinLogo :size="20" weight="fill" aria-hidden="true" />
                    </PillButton>
                    <PillButton :href="githubUrl" external variant="icon" size="lg" :theme-styles="themeStyles"
                        :aria-label="ui.github" :title="ui.github">
                        <PhGithubLogo :size="20" weight="fill" aria-hidden="true" />
                    </PillButton>
                </span>
            </div>

            <ul class="mt-9 flex flex-wrap gap-1.5" :aria-label="ui.skillsLabel">
                <li v-for="skill in skills" :key="skill" :class="themeStyles.chip"
                    class="rounded px-2.5 py-1 text-[13px] font-medium">
                    {{ skill }}
                </li>
            </ul>
        </div>

        <SeedField :theme-styles="themeStyles" :ui="ui" :alt="profile.name" :photo-url="profile.photoUrl"
            :photo-srcset="photoSrcset" :photo-sizes="PHOTO_SIZES" />

        <!-- Hidden while `highlights` is empty in the locale JSON; add entries to show the counters again. -->
        <ul v-if="highlights.length" class="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4"
            :aria-label="ui.highlightsLabel">
            <StatTile v-for="stat in highlights" :key="stat.label" :stat="stat" :theme-styles="themeStyles" />
        </ul>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { PhGithubLogo, PhLinkedinLogo } from '@phosphor-icons/vue'
import PillButton from './PillButton.vue'
import SeedField from './SeedField.vue'
import StatTile from './StatTile.vue'
import type { ThemeStyles } from '~/constants/theme'
import type { Hero, Highlight, Profile, UiCopy } from '~/types/portfolio'

const props = defineProps<{
    themeStyles: ThemeStyles
    profile: Profile
    hero: Hero
    highlights: Highlight[]
    skills: string[]
    ui: UiCopy
    linkedinUrl: string
    githubUrl: string
}>()

const { onAnchorClick } = useSmoothScroll()

// The photo is a Cloudinary URL with a `w_<width>` transform; the circle in the seed field is
// about 140px wide, so offer small widths (and 2x for sharp screens).
const PHOTO_WIDTHS = [160, 320, 480]
const PHOTO_SIZES = '(min-width: 1024px) 140px, 29vw'

const photoSrcset = computed(() => {
    const url = props.profile.photoUrl
    if (!url || !/\/upload\/[^/]*w_\d+/.test(url)) {
        return undefined
    }
    return PHOTO_WIDTHS.map((width) => `${url.replace(/w_\d+/, `w_${width}`)} ${width}w`).join(', ')
})
</script>
