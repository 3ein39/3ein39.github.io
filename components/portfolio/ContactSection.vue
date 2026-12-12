<template>
    <section id="contact" data-section="contact" class="scroll-mt-28 py-20 sm:py-28">
        <div :class="themeStyles.surface" class="reveal relative isolate overflow-hidden rounded-[40px] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div aria-hidden="true" :class="themeStyles.contactGlow" class="absolute inset-0 -z-10" />

            <div class="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
                <div class="flex flex-col">
                    <p :class="themeStyles.accentText" class="text-sm font-semibold sm:text-base">{{ section.eyebrow }}</p>
                    <h2 class="mt-3 text-5xl font-semibold tracking-[-0.045em] sm:text-7xl">{{ section.title }}</h2>
                    <p :class="themeStyles.textMuted" class="mt-6 max-w-md text-lg leading-relaxed text-pretty">
                        {{ section.intro }}
                    </p>

                    <div class="mt-10 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-10">
                        <PillButton :href="`mailto:${emailAddress}`" variant="primary" size="lg" :theme-styles="themeStyles">
                            <PhEnvelopeSimple :size="18" weight="bold" aria-hidden="true" />
                            <span dir="ltr">{{ emailAddress }}</span>
                        </PillButton>
                        <PillButton variant="icon" size="lg" :theme-styles="themeStyles"
                            :aria-label="copied ? ui.copied : ui.copyEmail" :title="ui.copyEmail" @click="copyEmail">
                            <PhCheck v-if="copied" :size="18" weight="bold" :class="themeStyles.accentText" aria-hidden="true" />
                            <PhCopy v-else :size="18" weight="bold" aria-hidden="true" />
                        </PillButton>
                        <PillButton :href="resumeUrl" external size="lg" :theme-styles="themeStyles">
                            <PhFileText :size="18" weight="bold" aria-hidden="true" />
                            {{ section.resume }}
                        </PillButton>
                    </div>
                    <p class="sr-only" aria-live="polite">{{ copied ? ui.copied : '' }}</p>
                </div>

                <form :class="themeStyles.card" class="space-y-4 rounded-[28px] p-5 sm:p-7" @submit.prevent="handleSubmit">
                    <div class="grid gap-4 sm:grid-cols-2">
                        <label class="block">
                            <span class="mb-2 block text-sm font-medium">{{ section.formName }}</span>
                            <input v-model="form.name" :class="inputClass" autocomplete="name" name="name" required type="text">
                        </label>
                        <label class="block">
                            <span class="mb-2 block text-sm font-medium">{{ section.formEmail }}</span>
                            <input v-model="form.email" :class="inputClass" autocomplete="email" name="email" required type="email">
                        </label>
                    </div>
                    <label class="block">
                        <span class="mb-2 block text-sm font-medium">{{ section.formMessage }}</span>
                        <textarea v-model="form.message" :class="inputClass" class="min-h-36 resize-y py-3"
                            :placeholder="section.formPlaceholder" name="message" required rows="5" />
                    </label>

                    <div class="flex flex-wrap items-center gap-4 pt-1">
                        <PillButton type="submit" variant="primary" size="lg" :theme-styles="themeStyles" class="w-full sm:w-auto">
                            {{ section.formSubmit }}
                            <PhPaperPlaneTilt :size="18" weight="bold" class="rtl:-scale-x-100" aria-hidden="true" />
                        </PillButton>
                        <p v-if="statusMessage" :class="themeStyles.accentText" class="text-sm font-medium" aria-live="polite">
                            {{ statusMessage }}
                        </p>
                    </div>
                </form>
            </div>
        </div>
    </section>
</template>

<script setup>
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import { PhCheck, PhCopy, PhEnvelopeSimple, PhFileText, PhPaperPlaneTilt } from '@phosphor-icons/vue'
import PillButton from './PillButton.vue'

const props = defineProps({
    themeStyles: {
        type: Object,
        required: true,
    },
    section: {
        type: Object,
        required: true,
    },
    ui: {
        type: Object,
        required: true,
    },
    emailAddress: {
        type: String,
        required: true,
    },
    resumeUrl: {
        type: String,
        required: true,
    },
})

const emit = defineEmits(['copy-email'])

const form = reactive({
    name: '',
    email: '',
    message: '',
})
const statusMessage = ref('')
const copied = ref(false)
let copiedTimer

const inputClass = computed(() => [
    props.themeStyles.input,
    'w-full rounded-2xl px-4 text-[15px] outline-none transition-shadow duration-200 focus:ring-2',
    'h-12',
])

const copyEmail = async () => {
    emit('copy-email')
    copied.value = true
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => {
        copied.value = false
    }, 2000)
}

onBeforeUnmount(() => clearTimeout(copiedTimer))

const handleSubmit = () => {
    const subject = encodeURIComponent(props.section.emailSubject)
    const body = encodeURIComponent(
        `${props.section.emailGreeting}\n\n${form.message}\n\n${props.section.formName}: ${form.name}\n${props.section.formEmail}: ${form.email}`,
    )
    statusMessage.value = props.section.formStatus
    window.location.href = `mailto:${props.emailAddress}?subject=${subject}&body=${body}`
}
</script>
