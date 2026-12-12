<template>
    <div class="reveal mb-10 max-w-3xl sm:mb-14">
        <p v-if="eyebrow" :class="themeStyles.accentText" class="text-sm font-semibold sm:text-base">{{ eyebrow }}</p>
        <h2 class="mt-3 text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl">
            {{ title }}
        </h2>
        <p v-if="description" :class="themeStyles.textMuted"
            class="mt-5 max-w-2xl text-lg leading-relaxed text-pretty">
            {{ description }}
        </p>
    </div>
</template>

<script setup>
defineProps({
    eyebrow: {
        type: String,
        default: '',
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        default: '',
    },
    themeStyles: {
        type: Object,
        required: true,
    },
})
</script>
