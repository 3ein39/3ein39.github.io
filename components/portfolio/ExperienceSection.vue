<template>
    <section id="experience" data-section="experience" class="scroll-mt-28 py-8 lg:py-12">
        <SectionReveal>
            <SectionHeading :description="section.description" :eyebrow="section.eyebrow" :title="section.title"
                :theme-styles="themeStyles" />

            <ol :class="[themeStyles.panel, 'border px-6 lg:px-8']">
                <li v-for="job in experience" :key="job.company"
                    class="grid gap-6 border-b border-[#176b4d]/25 py-8 last:border-b-0 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
                    <div>
                        <h3 class="text-2xl font-black">{{ job.company }}</h3>
                        <p :class="themeStyles.textMuted" class="mt-1 text-sm">{{ job.location }}</p>

                        <ul class="mt-4 flex flex-wrap gap-2">
                            <li v-for="item in job.stack" :key="item"
                                :class="[themeStyles.chip, 'border px-2 py-1 text-xs font-medium']">
                                {{ item }}
                            </li>
                        </ul>
                    </div>

                    <ol class="space-y-8">
                        <li v-for="role in job.roles" :key="`${role.title}-${role.period}`"
                            :class="[themeStyles.accentBorder, 'border-s-2 ps-5']">
                            <p :class="themeStyles.accentText" class="text-xs font-bold uppercase tracking-[0.2em]">
                                {{ role.period }}
                            </p>
                            <h4 class="mt-2 text-lg font-bold">{{ role.title }}</h4>

                            <ul class="mt-3 space-y-2">
                                <li v-for="highlight in role.highlights" :key="highlight" class="flex gap-3">
                                    <span :class="themeStyles.accentBg" class="mt-3 h-1.5 w-1.5 shrink-0"
                                        aria-hidden="true" />
                                    <p :class="themeStyles.textMuted" class="text-base leading-7">{{ highlight }}</p>
                                </li>
                            </ul>
                        </li>
                    </ol>
                </li>
            </ol>
        </SectionReveal>
    </section>
</template>

<script setup>
import SectionHeading from './SectionHeading.vue'
import SectionReveal from './SectionReveal.vue'

defineProps({
    themeStyles: {
        type: Object,
        required: true,
    },
    section: {
        type: Object,
        required: true,
    },
    experience: {
        type: Array,
        required: true,
    },
})
</script>
