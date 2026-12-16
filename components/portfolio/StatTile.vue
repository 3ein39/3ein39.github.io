<template>
    <li ref="root" :class="themeStyles.surface" class="reveal flex flex-col rounded-[28px] p-6 sm:p-7">
        <p class="text-5xl font-semibold tracking-[-0.045em] tabular-nums sm:text-6xl">
            <span dir="ltr">{{ stat.prefix }}{{ display }}{{ stat.suffix }}</span>
        </p>
        <p class="mt-4 text-[15px] font-semibold">{{ stat.label }}</p>
        <p :class="themeStyles.textMuted" class="mt-1 text-sm leading-relaxed">{{ stat.detail }}</p>
    </li>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { animate, useInView } from 'motion-v'
import type { ThemeStyles } from '~/constants/theme'
import type { Highlight } from '~/types/portfolio'

const props = defineProps<{
    stat: Highlight
    themeStyles: ThemeStyles
}>()

const root = ref<HTMLElement | null>(null)
// Server render and no-JS show the final value; the count only replays on the client.
const display = ref(props.stat.to)
// `once` is supported at runtime but missing from motion-v's option types, so pass it via a variable.
const inViewOptions = { once: true, amount: 0.3 } as Parameters<typeof useInView>[1]
const isInView = useInView(root, inViewOptions)
let controls: ReturnType<typeof animate> | undefined

onMounted(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || props.stat.from === props.stat.to) {
        return
    }

    display.value = props.stat.from
    watch(isInView, (visible: boolean) => {
        if (!visible) {
            return
        }

        controls = animate(props.stat.from, props.stat.to, {
            duration: 1.8,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (value: number) => {
                display.value = Math.round(value)
            },
        })
    }, { immediate: true })
})

onBeforeUnmount(() => controls?.stop())
</script>
