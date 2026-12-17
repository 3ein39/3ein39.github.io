<template>
    <aside :class="TONES[type].ring" class="not-prose my-8 rounded-[10px] bg-raised p-5 ring-1 ring-inset sm:p-6">
        <p :class="TONES[type].text" class="flex items-center gap-2 text-sm font-semibold">
            <span aria-hidden="true" class="flex gap-[3px]">
                <span v-for="dot in 3" :key="dot" :class="TONES[type].dot" class="h-1.5 w-1.5 rounded-full" />
            </span>
            {{ title || labels[type] }}
        </p>
        <div :class="themeStyles.textMuted" class="mt-2 text-base leading-relaxed [&_p+p]:mt-3">
            <slot />
        </div>
    </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { themeStyles } from '~/constants/theme'

type CalloutType = 'tip' | 'note' | 'warning'

withDefaults(defineProps<{
    type?: CalloutType
    title?: string
}>(), {
    type: 'note',
    title: '',
})

// Tips are cyan, notes pollen, warnings coral (see DESIGN.md).
const TONES: Record<CalloutType, { text: string; dot: string; ring: string }> = {
    tip: { text: 'text-signal-ink', dot: 'bg-signal', ring: 'ring-signal/25' },
    note: { text: 'text-pollen-ink', dot: 'bg-pollen', ring: 'ring-pollen/25' },
    warning: { text: 'text-coral-ink', dot: 'bg-coral', ring: 'ring-coral/25' },
}

const route = useRoute()
const labels = computed<Record<CalloutType, string>>(() => route.path.startsWith('/ar')
    ? { tip: 'نصيحة', note: 'ملاحظة', warning: 'انتبه' }
    : { tip: 'Tip', note: 'Note', warning: 'Careful' })
</script>
