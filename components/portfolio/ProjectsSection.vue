<template>
    <section id="projects" data-section="projects" class="scroll-mt-28 py-20 sm:py-28">
        <SectionHeading :description="section.description" :eyebrow="section.eyebrow" :title="section.title"
            :theme-styles="themeStyles" />

        <div class="grid gap-4 md:grid-cols-2">
            <a v-for="(project, index) in projects" :key="project.title" :href="project.githubUrl" target="_blank"
                rel="noreferrer" :aria-label="`${project.title}: ${section.viewOnGithub}`"
                :class="[themeStyles.surface, themeStyles.focusRing, index === 0 ? 'md:col-span-2' : '']"
                class="reveal group relative isolate flex flex-col overflow-hidden rounded-[32px] p-7 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:p-9"
                @pointermove="trackPointer">
                <!-- Cursor-following glow; position comes from CSS variables, not reactive state. -->
                <span aria-hidden="true"
                    class="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    :style="{ background: `radial-gradient(560px circle at var(--spot-x, 50%) var(--spot-y, 0%), ${themeStyles.spotlight}, transparent 45%)` }" />

                <div class="flex items-start justify-between gap-4">
                    <p :class="themeStyles.accentText" class="text-sm font-semibold">{{ project.category }}</p>
                    <span :class="themeStyles.secondaryButton"
                        class="grid h-10 w-10 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45">
                        <PhArrowUpRight :size="18" weight="bold" aria-hidden="true" />
                    </span>
                </div>

                <div :class="index === 0 && project.metrics?.length ? 'lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12' : ''"
                    class="flex flex-1 flex-col">
                    <div class="flex flex-col">
                        <h3 :class="index === 0 ? 'mt-4 text-4xl sm:text-5xl' : 'mt-3 text-2xl sm:text-3xl'"
                            class="font-semibold tracking-[-0.035em] text-balance">
                            {{ project.title }}
                        </h3>

                        <p :class="[themeStyles.textMuted, index === 0 ? 'text-lg' : 'text-base']"
                            class="mt-4 leading-relaxed text-pretty">
                            {{ project.summary }}
                        </p>
                    </div>

                    <dl v-if="project.metrics?.length" class="mt-8 grid grid-cols-2 gap-3 lg:mt-4 lg:self-end">
                        <div v-for="metric in project.metrics" :key="metric.label" :class="themeStyles.card"
                            class="flex flex-col-reverse justify-end rounded-[22px] p-5">
                            <dt :class="themeStyles.textMuted" class="mt-2 text-sm leading-snug">{{ metric.label }}</dt>
                            <dd class="text-4xl font-semibold tracking-[-0.04em] tabular-nums sm:text-5xl">
                                <span dir="ltr">{{ metric.value }}</span>
                            </dd>
                        </div>
                    </dl>
                </div>

                <div class="mt-auto pt-8">
                    <ul class="flex flex-wrap gap-1.5">
                        <li v-for="item in project.stack" :key="item" :class="themeStyles.chip"
                            class="rounded-full px-3 py-1 text-xs font-medium">
                            {{ item }}
                        </li>
                    </ul>
                    <p :class="themeStyles.textMuted" class="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                        <PhGithubLogo :size="16" weight="fill" aria-hidden="true" />
                        {{ section.viewOnGithub }}
                    </p>
                </div>
            </a>
        </div>

        <p class="reveal mt-10">
            <a :href="section.githubProjectsUrl" target="_blank" rel="noreferrer"
                :class="[themeStyles.accentText, themeStyles.focusRing]"
                class="group inline-flex items-center gap-2 rounded-full text-[15px] font-semibold focus:outline-none focus-visible:ring-2">
                {{ section.githubLink }}
            </a>
        </p>
    </section>
</template>

<script setup>
import { PhArrowUpRight, PhGithubLogo } from '@phosphor-icons/vue'
import SectionHeading from './SectionHeading.vue'

defineProps({
    themeStyles: {
        type: Object,
        required: true,
    },
    section: {
        type: Object,
        required: true,
    },
    projects: {
        type: Array,
        required: true,
    },
})

const trackPointer = (event) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
}
</script>
