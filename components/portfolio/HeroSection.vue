<template>
    <section id="top" data-section="top" class="scroll-mt-28 pt-6 sm:pt-10">
        <div class="grid gap-4 lg:grid-cols-12">
            <div :class="themeStyles.surface" style="--i: 0"
                class="rise flex flex-col rounded-[32px] p-7 sm:p-12 lg:col-span-8">
                <p :class="themeStyles.accentSoft"
                    class="inline-flex w-fit items-center gap-2.5 rounded-full px-3.5 py-1.5 text-sm font-medium">
                    <span class="relative flex h-2 w-2" aria-hidden="true">
                        <span :class="themeStyles.accentBg"
                            class="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:hidden" />
                        <span :class="themeStyles.accentBg" class="relative inline-flex h-2 w-2 rounded-full" />
                    </span>
                    {{ hero.availability }}
                </p>

                <h1 class="rise mt-8 text-[clamp(3.25rem,8.5vw,7rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
                    style="--i: 1">
                    {{ profile.name }}
                </h1>

                <p class="rise mt-5 text-2xl font-medium tracking-tight text-balance sm:text-3xl" style="--i: 2">
                    <span :class="themeStyles.gradientText"
                        class="bg-gradient-to-r bg-clip-text text-transparent rtl:bg-gradient-to-l">{{ hero.role }}</span>
                </p>

                <p :class="themeStyles.textMuted" class="rise mt-6 max-w-2xl text-lg leading-relaxed text-pretty"
                    style="--i: 3">
                    {{ hero.bio }}
                </p>

                <div class="rise mt-auto flex flex-wrap items-center gap-3 pt-10" style="--i: 4">
                    <PillButton href="#projects" variant="primary" size="lg" :theme-styles="themeStyles"
                        class="group" @click="onAnchorClick($event, '#projects')">
                        {{ hero.ctaWork }}
                        <PhArrowDown :size="18" weight="bold" aria-hidden="true"
                            class="transition-transform duration-300 group-hover:translate-y-0.5" />
                    </PillButton>
                    <PillButton href="#contact" size="lg" :theme-styles="themeStyles"
                        @click="onAnchorClick($event, '#contact')">
                        {{ hero.ctaContact }}
                    </PillButton>
                    <span class="flex gap-2 sm:ms-auto">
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
            </div>

            <div :class="themeStyles.surface" style="--i: 2"
                class="rise relative aspect-[4/5] overflow-hidden rounded-[32px] sm:aspect-[16/11] lg:col-span-4 lg:aspect-auto lg:min-h-[34rem]">
                <img v-if="profile.photoUrl" :src="profile.photoUrl" :srcset="photoSrcset" :sizes="PHOTO_SIZES"
                    :alt="profile.name" width="900" height="1125"
                    class="absolute inset-0 h-full w-full object-cover object-[50%_25%]" fetchpriority="high"
                    loading="eager">
                <span v-else class="absolute inset-0 grid place-items-center text-7xl font-semibold tracking-tight">
                    {{ profile.initials }}
                </span>

                <div :class="[themeStyles.glass, themeStyles.text]"
                    class="glass absolute inset-x-3 bottom-3 rounded-[22px] p-3 backdrop-blur-xl backdrop-saturate-150">
                    <ul class="flex flex-wrap gap-1.5" :aria-label="ui.skillsLabel">
                        <li v-for="skill in skills" :key="skill" :class="themeStyles.chip"
                            class="rounded-full px-2.5 py-1 text-xs font-medium">
                            {{ skill }}
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Hidden while `highlights` is empty in the locale JSON; add entries to show the counters again. -->
            <ul v-if="highlights.length" class="grid gap-4 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4"
                :aria-label="ui.highlightsLabel">
                <StatTile v-for="stat in highlights" :key="stat.label" :stat="stat" :theme-styles="themeStyles" />
            </ul>
        </div>
    </section>
</template>

<script setup>
import { computed } from 'vue'
import { PhArrowDown, PhGithubLogo, PhLinkedinLogo } from '@phosphor-icons/vue'
import PillButton from './PillButton.vue'
import StatTile from './StatTile.vue'

const props = defineProps({
    themeStyles: {
        type: Object,
        required: true,
    },
    profile: {
        type: Object,
        required: true,
    },
    hero: {
        type: Object,
        required: true,
    },
    highlights: {
        type: Array,
        required: true,
    },
    skills: {
        type: Array,
        required: true,
    },
    ui: {
        type: Object,
        required: true,
    },
    linkedinUrl: {
        type: String,
        required: true,
    },
    githubUrl: {
        type: String,
        required: true,
    },
})

const { onAnchorClick } = useSmoothScroll()

// The photo is a Cloudinary URL with a `w_<width>` transform. Offer smaller widths so
// phones don't download the 900px version for a ~380px slot.
const PHOTO_WIDTHS = [400, 700, 900]
// Full width minus page padding below lg; about a third of the 72rem container from lg up.
const PHOTO_SIZES = '(min-width: 1024px) 380px, calc(100vw - 32px)'

const photoSrcset = computed(() => {
    const url = props.profile.photoUrl
    if (!url || !/\/upload\/[^/]*w_\d+/.test(url)) {
        return undefined
    }
    return PHOTO_WIDTHS.map((width) => `${url.replace(/w_\d+/, `w_${width}`)} ${width}w`).join(', ')
})
</script>
