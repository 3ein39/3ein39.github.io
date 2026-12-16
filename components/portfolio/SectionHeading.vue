<template>
    <div class="mb-10 max-w-3xl sm:mb-12">
        <h2 class="text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
            {{ title }}
        </h2>
        <p v-if="description" :class="themeStyles.textMuted"
            class="mt-4 max-w-[60ch] text-lg leading-relaxed text-pretty">
            {{ description }}
        </p>
    </div>
</template>

<script setup lang="ts">
import type { ThemeStyles } from '~/constants/theme'
withDefaults(defineProps<{
    title: string
    description?: string
    themeStyles: ThemeStyles
}>(), {
    description: '',
})
</script>
