<template>
    <section id="testimonials" data-section="testimonials" class="scroll-mt-28 py-20 sm:py-28">
        <SectionHeading :description="section.description" :eyebrow="section.eyebrow" :title="section.title"
            :theme-styles="themeStyles" />

        <figure :class="themeStyles.surface" class="reveal rounded-[32px] p-7 sm:p-12 lg:p-16">
            <PhQuotes :size="44" weight="fill" :class="themeStyles.accentText" class="rtl:-scale-x-100"
                aria-hidden="true" />

            <blockquote>
                <p class="mt-6 text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-balance sm:text-3xl lg:text-[2.6rem] lg:leading-[1.2]">
                    {{ leadParagraph }}
                </p>
                <div class="mt-8 grid gap-6 md:grid-cols-2">
                    <p v-for="paragraph in otherParagraphs" :key="paragraph" :class="themeStyles.textMuted"
                        class="text-lg leading-relaxed text-pretty">
                        {{ paragraph }}
                    </p>
                </div>
            </blockquote>

            <figcaption :class="themeStyles.divider"
                class="mt-10 flex flex-col gap-6 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex items-center gap-4">
                    <ProfileInitials :image-url="recommendation.photoUrl" :initials="recommendation.initials || initials"
                        :label="recommendation.author" :theme-styles="themeStyles" />
                    <div>
                        <p class="text-[17px] font-semibold">{{ recommendation.author }}</p>
                        <p :class="themeStyles.textMuted" class="text-sm">{{ recommendation.role }}</p>
                    </div>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                    <span :class="themeStyles.accentSoft"
                        class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
                        <PhLinkedinLogo :size="14" weight="fill" aria-hidden="true" />
                        {{ section.linkedinLabel }}
                    </span>
                    <span v-for="tag in section.tags" :key="tag" :class="themeStyles.chip"
                        class="rounded-full px-3 py-1 text-xs font-medium">
                        {{ tag }}
                    </span>
                    <span :class="themeStyles.textMuted" class="ms-1 text-xs">{{ recommendation.date }}</span>
                </div>
            </figcaption>
        </figure>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { PhLinkedinLogo, PhQuotes } from '@phosphor-icons/vue'
import ProfileInitials from './ProfileInitials.vue'
import SectionHeading from './SectionHeading.vue'
import type { ThemeStyles } from '~/constants/theme'
import type { Recommendation, Sections } from '~/types/portfolio'

const props = defineProps<{
    themeStyles: ThemeStyles
    section: Sections['recommendations']
    recommendation: Recommendation
}>()

const leadParagraph = computed(() => props.recommendation.paragraphs[0])
const otherParagraphs = computed(() => props.recommendation.paragraphs.slice(1))
const initials = computed(() => props.recommendation.author
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2))
</script>
