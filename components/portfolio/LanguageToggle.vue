<template>
    <!-- No aria-label: the accessible name starts with the visible text ("EN" / "English"),
         so voice-control users can say what they see; the sr-only text adds the purpose. -->
    <PillButton size="sm" :theme-styles="themeStyles" :disabled="disabled" class="!px-3"
        @click="$emit('toggle')">
        <PhTranslate :size="16" weight="bold" aria-hidden="true" />
        <span :lang="nextLocale" class="hidden sm:inline">{{ nextName }}</span>
        <span :lang="nextLocale" class="sm:hidden">{{ nextShort }}</span>
        <span class="sr-only">, {{ ariaLabel }}</span>
    </PillButton>
</template>

<script setup>
import { computed } from 'vue'
import { PhTranslate } from '@phosphor-icons/vue'
import { LOCALE_META, SUPPORTED_LOCALES } from '~/constants/locales'
import PillButton from './PillButton.vue'

const props = defineProps({
    locale: {
        type: String,
        required: true,
    },
    themeStyles: {
        type: Object,
        required: true,
    },
    disabled: {
        type: Boolean,
        default: false,
    },
    ariaLabel: {
        type: String,
        default: 'Switch language',
    },
})

defineEmits(['toggle'])

const nextLocale = computed(() => {
    const currentIndex = SUPPORTED_LOCALES.indexOf(props.locale)
    return SUPPORTED_LOCALES[(currentIndex + 1) % SUPPORTED_LOCALES.length]
})

const nextName = computed(() => LOCALE_META[nextLocale.value]?.name ?? nextLocale.value)
const nextShort = computed(() => LOCALE_META[nextLocale.value]?.label ?? nextLocale.value.toUpperCase())
</script>
