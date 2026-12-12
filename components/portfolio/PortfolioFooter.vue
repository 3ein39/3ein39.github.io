<template>
    <footer :class="[themeStyles.textMuted, themeStyles.divider]" class="mt-4 border-t py-8 text-sm">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>{{ leftText }}</p>
            <button type="button" :class="themeStyles.focusRing"
                class="hidden w-fit items-center gap-1.5 rounded-full transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 md:inline-flex"
                @click="$emit('open-palette')">
                {{ hintBefore }}<kbd :class="themeStyles.chip" class="rounded-md px-1.5 py-0.5 font-sans text-xs font-semibold">{{ shortcutLabel }}</kbd>{{ hintAfter }}
            </button>
        </div>
    </footer>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    themeStyles: {
        type: Object,
        required: true,
    },
    leftText: {
        type: String,
        required: true,
    },
    // Contains a `{key}` placeholder for the keyboard shortcut.
    paletteHint: {
        type: String,
        default: '',
    },
    shortcutLabel: {
        type: String,
        default: '⌘K',
    },
})

defineEmits(['open-palette'])

const hintParts = computed(() => props.paletteHint.split('{key}'))
const hintBefore = computed(() => hintParts.value[0] ?? '')
const hintAfter = computed(() => hintParts.value[1] ?? '')
</script>
