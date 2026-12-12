<template>
    <component :is="href ? 'a' : 'button'" :href="href || undefined" :type="href ? undefined : type"
        :target="external ? '_blank' : undefined" :rel="external ? 'noreferrer' : undefined" :class="classes">
        <slot />
    </component>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    themeStyles: {
        type: Object,
        required: true,
    },
    // primary | secondary | icon
    variant: {
        type: String,
        default: 'secondary',
    },
    // sm | md | lg
    size: {
        type: String,
        default: 'md',
    },
    href: {
        type: String,
        default: '',
    },
    external: {
        type: Boolean,
        default: false,
    },
    type: {
        type: String,
        default: 'button',
    },
})

const SIZES = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-5 text-sm',
    lg: 'h-12 px-6 text-[15px]',
}

const ICON_SIZES = {
    sm: 'h-9 w-9',
    md: 'h-11 w-11',
    lg: 'h-12 w-12',
}

const classes = computed(() => [
    props.variant === 'primary' ? props.themeStyles.primaryButton : props.themeStyles.secondaryButton,
    props.variant === 'icon' ? ICON_SIZES[props.size] : SIZES[props.size],
    props.themeStyles.focusRing,
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium',
    'transition-[background-color,transform] duration-200 ease-out active:scale-[0.96]',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
])
</script>
