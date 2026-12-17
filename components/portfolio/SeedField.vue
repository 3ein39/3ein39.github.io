<template>
    <figure class="flex flex-col items-center">
        <div class="relative aspect-square w-full max-w-[30rem]">
            <svg ref="field" viewBox="-100 -100 200 200" class="absolute inset-0 h-full w-full" aria-hidden="true">
                <circle v-for="seed in seeds" :key="seed.index" :cx="seed.x" :cy="seed.y" :r="seed.size"
                    :class="seed.tone" class="seed" :style="{ '--k': seed.index }" />
            </svg>

            <img v-if="photoUrl" :src="photoUrl" :srcset="photoSrcset" :sizes="photoSizes" :alt="alt" width="400"
                height="400" fetchpriority="high" loading="eager"
                class="absolute left-1/2 top-1/2 aspect-square w-[29%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover object-[50%_22%] ring-1 ring-line">
        </div>

        <figcaption class="mt-5 w-full max-w-[30rem]">
            <div class="flex items-center gap-4">
                <label :for="inputId" :class="themeStyles.textMuted" class="shrink-0 text-sm">{{ ui.seedAngle }}</label>
                <input :id="inputId" v-model.number="angle" type="range" min="120" max="150" step="0.1"
                    class="h-1.5 min-w-0 flex-1 cursor-pointer accent-signal-ink" @input="onInput">
                <output :for="inputId" :class="themeStyles.dataText" dir="ltr"
                    class="w-16 shrink-0 text-end text-sm font-medium tabular-nums">{{ angle.toFixed(1) }}°</output>
            </div>
            <div class="mt-3 flex min-h-9 items-start justify-between gap-4">
                <p :class="themeStyles.textMuted" class="text-sm leading-relaxed text-pretty">{{ ui.seedCaption }}</p>
                <button v-show="isOffGolden" type="button" :class="[themeStyles.accentText, themeStyles.focusRing]"
                    class="shrink-0 rounded-md text-sm font-medium underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2"
                    @click="reset">
                    {{ ui.seedReset }}
                </button>
            </div>
        </figcaption>
    </figure>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId } from 'vue'
import type { ThemeStyles } from '~/constants/theme'
import type { UiCopy } from '~/types/portfolio'

const props = withDefaults(defineProps<{
    themeStyles: ThemeStyles
    ui: UiCopy
    alt: string
    photoUrl?: string
    photoSrcset?: string
    photoSizes?: string
}>(), {
    photoUrl: '',
    photoSrcset: undefined,
    photoSizes: undefined,
})

// The golden angle: 360° × (2 − φ). Seeds placed this far apart never line up.
const GOLDEN_ANGLE = 137.50776
const SEED_COUNT = 500
// Skip the innermost seeds so the spiral starts at the photo's edge.
const FIRST_SEED = 65
const SPREAD = 4.09

interface Seed {
    index: number
    x: number
    y: number
    size: number
    tone: string
}

// A few seeds carry the accents; the rest stay quiet so the pattern, not the colour, is what you see.
const toneFor = (index: number): string => {
    if (index % 34 === 0) return 'fill-signal'
    if (index % 21 === 0) return 'fill-pollen'
    if (index % 55 === 0) return 'fill-coral'
    return index % 8 === 0 ? 'fill-ink/30' : 'fill-ink/[0.13]'
}

const position = (index: number, degrees: number): { x: number; y: number } => {
    const n = index + FIRST_SEED
    const radius = SPREAD * Math.sqrt(n)
    const theta = (n * degrees * Math.PI) / 180
    return { x: radius * Math.cos(theta), y: radius * Math.sin(theta) }
}

const round = (value: number): number => Math.round(value * 100) / 100

// Rendered on the server at the golden angle; later angle changes update the DOM directly.
const seeds: Seed[] = Array.from({ length: SEED_COUNT }, (_, index) => {
    const { x, y } = position(index, GOLDEN_ANGLE)
    return { index, x: round(x), y: round(y), size: round(0.9 + (index / SEED_COUNT) * 1.4), tone: toneFor(index) }
})

const field = ref<SVGSVGElement | null>(null)
const angle = ref(GOLDEN_ANGLE)
const inputId = useId()
const isOffGolden = computed(() => Math.abs(angle.value - GOLDEN_ANGLE) > 0.05)

const draw = (degrees: number): void => {
    const circles = field.value?.children
    if (!circles) return
    for (let index = 0; index < circles.length; index++) {
        const { x, y } = position(index, degrees)
        circles[index]!.setAttribute('cx', x.toFixed(2))
        circles[index]!.setAttribute('cy', y.toFixed(2))
    }
}

let tween: { kill: () => void } | undefined

const onInput = (): void => {
    tween?.kill()
    draw(angle.value)
}

const reset = async (): Promise<void> => {
    tween?.kill()
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
        angle.value = GOLDEN_ANGLE
        draw(GOLDEN_ANGLE)
        return
    }

    // GSAP loads on first use so it never weighs on the first page load.
    const { gsap } = await import('gsap')
    const state = { degrees: angle.value }
    tween = gsap.to(state, {
        degrees: GOLDEN_ANGLE,
        duration: 1.2,
        ease: 'elastic.out(1, 0.5)',
        onUpdate: () => {
            angle.value = state.degrees
            draw(state.degrees)
        },
    })
}

onBeforeUnmount(() => tween?.kill())
</script>

<style scoped>
/* The one orchestrated moment on the page: seeds grow outward from the photo on load.
   Plain CSS, so it plays before hydration and the seeds are in the HTML for everyone. */
.seed {
    transform-box: fill-box;
    transform-origin: center;
}

@media (prefers-reduced-motion: no-preference) {
    .seed {
        animation: seed-grow 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        animation-delay: calc(var(--k) * 1.8ms + 120ms);
    }
}

@keyframes seed-grow {
    from {
        transform: scale(0);
    }
}
</style>
