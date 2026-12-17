<template>
    <section id="projects" data-section="projects" class="scroll-mt-28 py-20 sm:py-28">
        <SectionHeading :title="section.title" :theme-styles="themeStyles" />

        <div class="grid gap-4 md:grid-cols-2">
            <a v-for="(project, index) in projects" :key="project.title" :href="project.githubUrl" target="_blank"
                rel="noreferrer" :aria-label="`${project.title}: ${section.viewOnGithub}`"
                :class="[themeStyles.surface, themeStyles.focusRing, index === 0 ? 'md:col-span-2 lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]' : '']"
                class="group flex flex-col overflow-hidden rounded-[10px] transition-shadow duration-300 hover:ring-signal/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">
                <div :class="index === 0 ? 'h-44 lg:order-last lg:h-auto lg:border-b-0 lg:border-s' : 'h-36'"
                    class="relative overflow-hidden border-b border-line"
                   >
                    <ProjectArt :pattern="artFor(index).pattern" :tone="artFor(index).tone"
                        class="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none" />
                </div>

                <div class="flex flex-1 flex-col p-6 sm:p-8">
                    <p :class="themeStyles.textMuted" class="text-sm">{{ project.category }}</p>
                    <h3 :class="index === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'"
                        class="mt-2 font-semibold tracking-[-0.03em] text-balance">
                        {{ project.title }}
                    </h3>
                    <p :class="themeStyles.textMuted" class="mt-3 max-w-[62ch] text-base leading-relaxed text-pretty">
                        {{ project.summary }}
                    </p>

                    <dl v-if="project.metrics?.length" class="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                        <div v-for="metric in project.metrics" :key="metric.label" class="flex flex-col-reverse">
                            <dt :class="themeStyles.textMuted" class="mt-1 text-sm leading-snug">{{ metric.label }}</dt>
                            <dd :class="themeStyles.dataText" class="text-3xl font-semibold tracking-[-0.03em] tabular-nums">
                                <span dir="ltr">{{ metric.value }}</span>
                            </dd>
                        </div>
                    </dl>

                    <div class="mt-auto pt-7">
                        <ul class="flex flex-wrap gap-1.5">
                            <li v-for="item in project.stack" :key="item" :class="themeStyles.chip"
                                class="rounded px-2 py-0.5 text-xs font-medium">
                                {{ item }}
                            </li>
                        </ul>
                        <p :class="themeStyles.accentText" class="mt-5 inline-flex items-center gap-2 text-sm font-medium">
                            <PhGithubLogo :size="16" weight="fill" aria-hidden="true" />
                            <span class="underline-offset-4 group-hover:underline">{{ section.viewOnGithub }}</span>
                        </p>
                    </div>
                </div>
            </a>
        </div>

        <p class="mt-8">
            <a :href="section.githubProjectsUrl" target="_blank" rel="noreferrer"
                :class="[themeStyles.accentText, themeStyles.focusRing]"
                class="rounded-md text-[15px] font-medium underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2">
                {{ section.githubLink }}
            </a>
        </p>
    </section>
</template>

<script setup lang="ts">
import { PhGithubLogo } from '@phosphor-icons/vue'
import ProjectArt, { type ArtPattern, type ArtTone } from './ProjectArt.vue'
import SectionHeading from './SectionHeading.vue'
import type { ThemeStyles } from '~/constants/theme'
import type { Project, Sections } from '~/types/portfolio'

defineProps<{
    themeStyles: ThemeStyles
    section: Sections['work']
    projects: Project[]
}>()

// One growth pattern per project, in the order of the locale JSON: a seed cluster for
// ServiceSphere (many providers), branching veins for the parallel MPI work, tree rings for BookEra.
const ART: { pattern: ArtPattern; tone: ArtTone }[] = [
    { pattern: 'cluster', tone: 'coral' },
    { pattern: 'veins', tone: 'signal' },
    { pattern: 'rings', tone: 'pollen' },
]

const artFor = (index: number) => ART[index % ART.length]!
</script>
