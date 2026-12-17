<template>
    <figure :class="themeStyles.surface" class="not-prose my-10 rounded-[10px] p-5 sm:p-7">
        <div class="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <svg ref="field" viewBox="-100 -100 200 200" class="mx-auto aspect-square w-full max-w-[18rem]"
                aria-hidden="true">
                <circle v-for="seed in seeds" :key="seed.index" :cx="seed.x" :cy="seed.y" :r="seed.size"
                    :class="seed.tone" />
            </svg>

            <div>
                <p :class="themeStyles.dataText" dir="ltr" class="text-4xl font-semibold tabular-nums tracking-tight rtl:text-end">
                    {{ angle.toFixed(1) }}°
                </p>
                <p :class="themeStyles.textMuted" class="mt-1 text-sm">{{ text.turn }} <span dir="ltr" class="tabular-nums">{{ (angle / 360).toFixed(3) }}</span></p>
                <p class="mt-4 min-h-[3.25rem] text-base font-medium leading-snug">{{ verdict }}</p>

                <input v-model.number="angle" type="range" min="90" max="180" step="0.1" :aria-label="text.slider"
                    class="mt-4 h-1.5 w-full cursor-pointer accent-signal-ink" @input="stopTween(); draw(angle)">

                <div class="mt-4 flex flex-wrap gap-2">
                    <button v-for="preset in presets" :key="preset.label" type="button"
                        :class="[Math.abs(angle - preset.degrees) < 0.05 ? themeStyles.primaryButton : themeStyles.secondaryButton, themeStyles.focusRing]"
                        class="h-9 rounded-lg px-3 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                        @click="goTo(preset.degrees)">
                        {{ preset.label }}
                    </button>
                </div>
            </div>
        </div>
    </figure>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { themeStyles } from '~/constants/theme'

const GOLDEN_ANGLE = 137.50776
const SEED_COUNT = 320

const route = useRoute()
const isArabic = computed(() => route.path.startsWith('/ar'))

const text = computed(() => isArabic.value
    ? { turn: 'نسبة من الدورة:', slider: 'الزاوية بين البذور', spokes: (n: number) => `تصطف البذور في ${n} أذرع مستقيمة، وتبقى بينها فجوات.`, none: 'لا أذرع ولا فجوات: كل بذرة جديدة تسقط في أوسع فراغ متبقٍ.', golden: 'الذهبية' }
    : { turn: 'Fraction of a turn:', slider: 'Angle between seeds', spokes: (n: number) => `Seeds line up in ${n} straight spokes, with gaps between them.`, none: 'No spokes and no gaps: each new seed lands in the biggest space left.', golden: 'Golden' })

const presets = computed(() => [
    { label: '½', degrees: 180 },
    { label: '⅓', degrees: 120 },
    { label: '⅖', degrees: 144 },
    { label: '⅜', degrees: 135 },
    { label: text.value.golden, degrees: GOLDEN_ANGLE },
])

const toneFor = (index: number): string => {
    if (index % 34 === 0) return 'fill-signal'
    if (index % 21 === 0) return 'fill-pollen'
    if (index % 13 === 0) return 'fill-coral'
    return 'fill-ink/25'
}

const position = (index: number, degrees: number): { x: number; y: number } => {
    const n = index + 1
    const radius = 5.4 * Math.sqrt(n)
    const theta = (n * degrees * Math.PI) / 180
    return { x: radius * Math.cos(theta), y: radius * Math.sin(theta) }
}

const seeds = Array.from({ length: SEED_COUNT }, (_, index) => {
    const { x, y } = position(index, 120)
    return { index, x: x.toFixed(2), y: y.toFixed(2), size: (1 + (index / SEED_COUNT) * 1.6).toFixed(2), tone: toneFor(index) }
})

// Starts on a "bad" angle so the reader sees the spokes first.
const angle = ref(120)
const field = ref<SVGSVGElement | null>(null)

// An angle that is a simple fraction p/q of a turn puts every q-th seed on the same line.
const spokes = computed(() => {
    const turn = angle.value / 360
    for (let q = 1; q <= 21; q++) {
        if (Math.abs(turn * q - Math.round(turn * q)) < 0.004) return q
    }
    return 0
})

const verdict = computed(() => (spokes.value ? text.value.spokes(spokes.value) : text.value.none))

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
const stopTween = (): void => tween?.kill()

const goTo = async (degrees: number): Promise<void> => {
    stopTween()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        angle.value = degrees
        draw(degrees)
        return
    }

    // The seeds glide from one arrangement to the next, so you can watch the spokes form and dissolve.
    const { gsap } = await import('gsap')
    const state = { degrees: angle.value }
    tween = gsap.to(state, {
        degrees,
        duration: 1.4,
        ease: 'power3.inOut',
        onUpdate: () => {
            angle.value = state.degrees
            draw(state.degrees)
        },
    })
}

onBeforeUnmount(stopTween)
</script>
