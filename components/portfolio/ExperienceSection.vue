<template>
    <section id="experience" data-section="experience" class="scroll-mt-28 py-20 sm:py-28">
        <SectionHeading :description="section.description" :title="section.title" :theme-styles="themeStyles" />

        <div ref="track" class="relative">
            <!-- The rail fills with scroll progress through the timeline. -->
            <div aria-hidden="true" :class="themeStyles.rail" class="absolute bottom-2 start-[5px] top-2 w-px">
                <motion.div :class="themeStyles.railFill" class="h-full w-full origin-top"
                    :style="{ scaleY: railProgress }" />
            </div>

            <ol class="space-y-14 sm:space-y-16">
                <li v-for="job in experience" :key="job.company"
                    class="relative grid gap-6 ps-8 sm:ps-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
                    <span aria-hidden="true" :class="themeStyles.dot"
                        class="absolute start-0 top-2.5 h-[11px] w-[11px] rounded-full border-2" />

                    <div class="lg:sticky lg:top-24 lg:self-start">
                        <h3 class="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{{ job.company }}</h3>
                        <p :class="themeStyles.textMuted" class="mt-1 text-[15px]">{{ job.location }}</p>
                        <ul class="mt-4 flex flex-wrap gap-1.5">
                            <li v-for="item in job.stack" :key="item" :class="themeStyles.chip"
                                class="rounded px-2 py-0.5 text-xs font-medium">
                                {{ item }}
                            </li>
                        </ul>
                    </div>

                    <ol class="divide-y divide-line">
                        <li v-for="role in job.roles" :key="`${role.title}-${role.period}`"
                            :class="themeStyles.divider" class="py-6 first:pt-1">
                            <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                                <h4 class="text-xl font-semibold tracking-tight">{{ role.title }}</h4>
                                <p :class="themeStyles.dataText" class="text-sm font-medium tabular-nums">{{ role.period }}</p>
                            </div>

                            <ul class="mt-4 space-y-3">
                                <li v-for="highlight in role.highlights" :key="highlight" class="flex gap-3">
                                    <span aria-hidden="true" class="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/30" />
                                    <p :class="themeStyles.textMuted" class="max-w-[68ch] text-base leading-relaxed">{{ highlight }}</p>
                                </li>
                            </ul>
                        </li>
                    </ol>
                </li>
            </ol>
        </div>
    </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { motion, useScroll, useSpring, useTransform } from 'motion-v'
import SectionHeading from './SectionHeading.vue'
import type { ThemeStyles } from '~/constants/theme'
import type { Experience, Sections } from '~/types/portfolio'

defineProps<{
    themeStyles: ThemeStyles
    section: Sections['experience']
    experience: Experience[]
}>()

const track = ref<HTMLElement | null>(null)
const reducedMotion = ref(false)

const { scrollYProgress } = useScroll({ target: track, offset: ['start 70%', 'end 55%'] })
const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
// With reduced motion the rail is simply drawn in full.
const railProgress = useTransform(smoothProgress, (value: number) => (reducedMotion.value ? 1 : value))

onMounted(() => {
    reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
</script>
