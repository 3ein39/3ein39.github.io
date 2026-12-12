<template>
    <div :class="[themeStyles.accentSoft, sizeClass, 'flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold']"
        :aria-label="label" role="img">
        <img v-if="imageUrl" :alt="label" :src="imageUrl" class="h-full w-full object-cover" loading="lazy">
        <span v-else aria-hidden="true">{{ displayInitials }}</span>
    </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    initials: {
        type: String,
        default: '',
    },
    imageUrl: {
        type: String,
        default: '',
    },
    themeStyles: {
        type: Object,
        required: true,
    },
    label: {
        type: String,
        default: '',
    },
    size: {
        type: String,
        default: 'md',
    },
})

const displayInitials = computed(() => props.initials?.trim() || 'HH')

const sizeClass = computed(() => (props.size === 'sm' ? 'h-12 w-12 text-sm' : 'h-14 w-14 text-base'))
</script>
