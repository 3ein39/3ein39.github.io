<template>
    <svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class="h-full w-full">
        <g v-if="pattern === 'rings'" fill="none" stroke-width="1.2" :class="strokeClass">
            <path v-for="ring in rings" :key="ring.d" :d="ring.d" :stroke-opacity="ring.opacity" />
        </g>

        <g v-else-if="pattern === 'veins'" fill="none" stroke-linecap="round" :class="strokeClass">
            <path v-for="vein in veins" :key="vein.d" :d="vein.d" :stroke-width="vein.width"
                :stroke-opacity="vein.opacity" />
        </g>

        <g v-else>
            <circle v-for="seed in cluster" :key="seed.key" :cx="seed.x" :cy="seed.y" :r="seed.r"
                :class="seed.accent ? fillClass : 'fill-ink/20'" />
        </g>
    </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export type ArtPattern = 'rings' | 'veins' | 'cluster'
export type ArtTone = 'signal' | 'pollen' | 'coral'

const props = defineProps<{
    pattern: ArtPattern
    tone: ArtTone
}>()

// Full class names so Tailwind finds them.
const STROKES: Record<ArtTone, string> = { signal: 'stroke-signal', pollen: 'stroke-pollen', coral: 'stroke-coral' }
const FILLS: Record<ArtTone, string> = { signal: 'fill-signal', pollen: 'fill-pollen', coral: 'fill-coral' }
const strokeClass = computed(() => STROKES[props.tone])
const fillClass = computed(() => FILLS[props.tone])

const f = (value: number): string => value.toFixed(1)

// Tree rings: slightly irregular loops around an off-centre pith, wider apart in good years.
const rings = computed(() => {
    const cx = 172
    const cy = 86
    let radius = 6
    return Array.from({ length: 11 }, (_, ring) => {
        radius += 7 + ((ring * 7) % 5) * 2.2
        const points = Array.from({ length: 72 }, (_, step) => {
            const theta = (step / 72) * Math.PI * 2
            const wobble = 1 + 0.045 * Math.sin(theta * 3 + ring) + 0.025 * Math.sin(theta * 7 - ring * 2)
            return `${f(cx + Math.cos(theta) * radius * wobble * 1.15)},${f(cy + Math.sin(theta) * radius * wobble)}`
        })
        return { d: `M${points.join('L')}Z`, opacity: 0.9 - ring * 0.07 }
    })
})

// Leaf veins: a curved midrib with alternating side veins, each splitting once.
const veins = computed(() => {
    const paths: { d: string; width: number; opacity: number }[] = []
    const midrib = (t: number): [number, number] => [20 + t * 290, 140 - t * 110 - Math.sin(t * Math.PI) * 18]
    const [sx, sy] = midrib(0)
    const [mx, my] = midrib(0.5)
    const [ex, ey] = midrib(1)
    paths.push({ d: `M${f(sx)},${f(sy)} Q${f(mx)},${f(my - 18)} ${f(ex)},${f(ey)}`, width: 2, opacity: 0.95 })

    for (let index = 1; index <= 8; index++) {
        const t = index / 9.4
        const [x, y] = midrib(t)
        const side = index % 2 === 0 ? 1 : -1
        const length = 46 - index * 2.6
        const tipX = x + length * 0.55
        const tipY = y + side * length
        paths.push({ d: `M${f(x)},${f(y)} Q${f(x + length * 0.1)},${f(y + side * length * 0.6)} ${f(tipX)},${f(tipY)}`, width: 1.3, opacity: 0.75 })
        const forkX = x + length * 0.22
        const forkY = y + side * length * 0.5
        paths.push({ d: `M${f(forkX)},${f(forkY)} Q${f(forkX + 14)},${f(forkY + side * 6)} ${f(forkX + 26)},${f(forkY + side * 3)}`, width: 0.9, opacity: 0.45 })
    }
    return paths
})

// Seed cluster: the hero's golden-angle rule at a small scale.
const cluster = computed(() => {
    const golden = Math.PI * (3 - Math.sqrt(5))
    return Array.from({ length: 160 }, (_, index) => {
        const n = index + 4
        const radius = 5.2 * Math.sqrt(n)
        return {
            key: index,
            x: f(160 + radius * Math.cos(n * golden)),
            y: f(80 + radius * Math.sin(n * golden)),
            r: f(1 + (index / 160) * 1.6),
            accent: index % 13 === 0 || index < 6,
        }
    })
})
</script>
