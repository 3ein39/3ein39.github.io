<template>
    <PillButton variant="icon" size="sm" :theme-styles="themeStyles" :aria-label="label" :title="label"
        @click="onClick">
        <PhSun :size="18" weight="bold" aria-hidden="true" class="hidden dark:block" />
        <PhMoon :size="18" weight="bold" aria-hidden="true" class="dark:hidden" />
    </PillButton>
</template>

<script setup>
import { PhMoon, PhSun } from '@phosphor-icons/vue'
import PillButton from './PillButton.vue'

defineProps({
    label: {
        type: String,
        required: true,
    },
    themeStyles: {
        type: Object,
        required: true,
    },
})

const emit = defineEmits(['toggle'])

// Hand the button's centre to the page so the theme transition can grow from it.
const onClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    emit('toggle', { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
}
</script>
