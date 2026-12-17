<template>
    <figure :class="themeStyles.surface" class="not-prose my-10 rounded-[10px] p-5 sm:p-7">
        <div class="flex flex-wrap gap-2" role="group" :aria-label="text.mode">
            <button v-for="option in modes" :key="option.value" type="button" :aria-pressed="mode === option.value"
                :class="[mode === option.value ? themeStyles.primaryButton : themeStyles.secondaryButton, themeStyles.focusRing]"
                class="h-9 rounded-lg px-3 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                @click="setMode(option.value)">
                {{ option.label }}
            </button>
        </div>

        <div class="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <p dir="ltr" class="text-4xl font-semibold tabular-nums tracking-tight"
                :class="overflow ? themeStyles.editorialText : themeStyles.dataText">
                {{ shown }}<span :class="themeStyles.textMuted" class="text-xl font-medium"> / {{ USABLE }}</span>
            </p>
            <p :class="themeStyles.textMuted" class="text-sm">
                {{ text.files }} <span dir="ltr" class="font-medium tabular-nums text-ink">{{ files }}</span>
            </p>
        </div>

        <div dir="ltr" class="mt-4 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px]" aria-hidden="true">
            <span v-for="slot in slots" :key="slot.index" :class="slot.tone"
                class="aspect-square rounded-[2px] transition-colors duration-150" />
        </div>

        <ul :class="themeStyles.textMuted" class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs">
            <li class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-[2px] bg-pollen" />{{ text.boss }}</li>
            <li class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-[2px] bg-ink/50" />{{ text.shared }}</li>
            <li class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-[2px] bg-ink/[0.08] ring-1 ring-inset ring-ink/30" />{{ text.reserved }}</li>
        </ul>

        <p class="mt-5 min-h-[3.25rem] text-base font-medium leading-snug" aria-live="polite">
            <code v-if="overflow" :class="themeStyles.editorialText" class="text-sm">error: sorry, too many clients already</code>
            <span v-else>{{ verdict }}</span>
        </p>

        <div class="mt-3 flex items-center gap-4">
            <button type="button" :class="[themeStyles.secondaryButton, themeStyles.focusRing]"
                class="h-9 shrink-0 rounded-lg px-3 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                @click="run">
                {{ text.run }}
            </button>
            <input v-model.number="files" type="range" min="0" :max="FILE_COUNT" step="1" :aria-label="text.files"
                class="h-1.5 w-full cursor-pointer accent-signal-ink" @input="stop">
        </div>

        <figcaption :class="themeStyles.textMuted" class="mt-5 text-xs leading-relaxed">{{ text.caption }}</figcaption>
    </figure>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { themeStyles } from '~/constants/theme'

type Mode = 'open' | 'close'

// A simplified model of the CI database: Postgres' default max_connections is 100, three of
// which are kept for superusers. The app's own pool is shared by every test file, and each
// module app's pg-boss instance keeps a few connections of its own.
const MAX_CONNECTIONS = 100
const RESERVED = 3
const USABLE = MAX_CONNECTIONS - RESERVED
const SHARED = 1
const PER_BOSS = 3
const FILE_COUNT = 40

const route = useRoute()
const isArabic = computed(() => route.path.startsWith('/ar'))

const text = computed(() => isArabic.value
    ? {
        mode: 'ماذا يحدث لتطبيق كل ملف اختبار',
        open: 'التطبيقات تبقى مفتوحة',
        close: 'إغلاق التطبيق بعد كل ملف',
        files: 'ملفات الاختبار المنتهية:',
        boss: 'pg-boss',
        shared: 'الـ pool المشترك للتطبيق',
        reserved: 'محجوزة للمشرفين',
        run: 'شغّل الاختبارات',
        idle: 'لم يبدأ أي ملف بعد: اتصال واحد للـ pool المشترك.',
        growing: (n: number) => `كل ملف يترك pg-boss مفتوحًا خلفه. ${n} اتصالًا منها لـ pg-boss.`,
        closing: 'كل ملف يغلق تطبيقه قبل أن يبدأ الملف التالي، فيبقى العدد ثابتًا مهما زادت الملفات.',
        caption: 'نموذج مبسّط: كل pg-boss هنا يبقي 3 اتصالات مفتوحة. الأرقام الحقيقية في الجدول بالأسفل.',
    }
    : {
        mode: 'What happens to each test file\'s app',
        open: 'Apps stay open',
        close: 'Close each app after its file',
        files: 'Test files finished:',
        boss: 'pg-boss',
        shared: 'Shared app pool',
        reserved: 'Reserved for superusers',
        run: 'Run the suite',
        idle: 'No file has run yet: one connection for the shared pool.',
        growing: (n: number) => `Every file leaves its pg-boss running. ${n} of these connections belong to pg-boss.`,
        closing: 'Each file closes its app before the next one starts, so the count stays flat however many files run.',
        caption: 'A simplified model: each pg-boss here keeps 3 connections open. The real numbers are in the table below.',
    })

const modes = computed<{ value: Mode; label: string }[]>(() => [
    { value: 'open', label: text.value.open },
    { value: 'close', label: text.value.close },
])

const mode = ref<Mode>('open')
const files = ref(0)

const bossConnections = computed(() => {
    if (files.value === 0) return 0
    return mode.value === 'open' ? files.value * PER_BOSS : PER_BOSS
})
const wanted = computed(() => SHARED + bossConnections.value)
const overflow = computed(() => wanted.value > USABLE)
const shown = computed(() => Math.min(wanted.value, USABLE))

const verdict = computed(() => {
    if (files.value === 0) return text.value.idle
    return mode.value === 'open' ? text.value.growing(bossConnections.value) : text.value.closing
})

const slots = computed(() => Array.from({ length: MAX_CONNECTIONS }, (_, index) => {
    let tone = 'bg-ink/[0.06]'
    if (index >= USABLE) tone = 'bg-ink/[0.08] ring-1 ring-inset ring-ink/30'
    else if (index < SHARED) tone = 'bg-ink/50'
    else if (index < shown.value) tone = overflow.value ? 'bg-coral' : 'bg-pollen'
    return { index, tone }
}))

let timer: ReturnType<typeof setInterval> | undefined
const stop = (): void => {
    if (timer) clearInterval(timer)
    timer = undefined
}

// The suite "runs" one file at a time. With apps left open it stops where Postgres refuses.
const run = (): void => {
    stop()
    const lastFile = (): number => mode.value === 'open'
        ? Math.min(FILE_COUNT, Math.floor((USABLE - SHARED) / PER_BOSS) + 1)
        : FILE_COUNT
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        files.value = lastFile()
        return
    }
    files.value = 0
    timer = setInterval(() => {
        if (files.value >= lastFile()) return stop()
        files.value++
    }, 90)
}

const setMode = (value: Mode): void => {
    mode.value = value
}

onBeforeUnmount(stop)
</script>
