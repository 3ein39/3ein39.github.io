<template>
    <section id="experience" data-section="experience" class="scroll-mt-28 py-20 sm:py-28">
        <SectionHeading :description="section.description" :eyebrow="section.eyebrow" :title="section.title"
            :theme-styles="themeStyles" />

        <div ref="track" class="relative">
            <!-- The rail fills with scroll progress through the timeline. -->
            <div aria-hidden="true" :class="themeStyles.rail"
                class="absolute bottom-2 start-[7px] top-2 w-[2px] overflow-hidden rounded-full">
                <motion.div :class="themeStyles.accentBg" class="h-full w-full origin-top"
                    :style="{ scaleY: railProgress }" />
            </div>

            <ol class="space-y-16 sm:space-y-20">
                <li v-for="job in experience" :key="job.company"
                    class="relative grid gap-6 ps-10 sm:ps-14 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
                    <span aria-hidden="true" :class="[themeStyles.dot]"
                        class="absolute start-0 top-2 h-4 w-4 rounded-full border-[3px]" />

                    <div class="lg:sticky lg:top-28 lg:self-start">
                        <h3 class="text-3xl font-semibold tracking-[-0.03em]">{{ job.company }}</h3>
                        <p :class="themeStyles.textMuted" class="mt-1 text-[15px]">{{ job.location }}</p>
                        <ul class="mt-5 flex flex-wrap gap-1.5">
                            <li v-for="item in job.stack" :key="item" :class="themeStyles.chip"
                                class="rounded-full px-3 py-1 text-xs font-medium">
                                {{ item }}
                            </li>
                        </ul>
                    </div>

                    <ol class="space-y-4">
                        <li v-for="role in job.roles" :key="`${role.title}-${role.period}`"
                            :class="themeStyles.surface" class="reveal rounded-[28px] p-6 sm:p-8">
                            <p :class="themeStyles.accentText" class="text-sm font-semibold">{{ role.period }}</p>
                            <h4 class="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">{{ role.title }}</h4>

                            <ul class="mt-5 space-y-3">
                                <li v-for="highlight in role.highlights" :key="highlight" class="flex gap-3">
                                    <PhCheckCircle :size="20" weight="fill" :class="themeStyles.accentText"
                                        class="mt-[3px] shrink-0" aria-hidden="true" />
                                    <p :class="themeStyles.textMuted" class="text-base leading-relaxed">{{ highlight }}</p>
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
import { PhCheckCircle } from '@phosphor-icons/vue'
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
