<template>
    <button type="button" :aria-label="label" aria-haspopup="dialog"
        :class="[themeStyles.secondaryButton, themeStyles.focusRing]"
        class="inline-flex h-9 items-center gap-2 rounded-lg px-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        @click="$emit('open')">
        <!-- On phones the palette doubles as the site menu. -->
        <PhList :size="18" weight="bold" class="md:hidden" aria-hidden="true" />
        <PhMagnifyingGlass :size="16" weight="bold" class="hidden md:block" aria-hidden="true" />
        <span class="hidden lg:inline">{{ label }}</span>
        <kbd :class="themeStyles.chip" class="hidden rounded px-1.5 py-0.5 font-sans text-[11px] font-semibold md:inline">
            {{ shortcutLabel }}
        </kbd>
    </button>
</template>

<script setup lang="ts">
import { PhList, PhMagnifyingGlass } from '@phosphor-icons/vue'
import type { ThemeStyles } from '~/constants/theme'

defineProps<{
    label: string
    shortcutLabel: string
    themeStyles: ThemeStyles
}>()

defineEmits<{
    open: []
}>()
</script>
