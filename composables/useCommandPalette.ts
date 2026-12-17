import { onBeforeUnmount, onMounted, ref } from 'vue'

// Open state and the ⌘K / Ctrl K shortcut for the command palette, shared by the home and notes pages.
export function useCommandPalette() {
    const isPaletteOpen = ref(false)
    const shortcutLabel = ref('⌘K')

    const onGlobalKeydown = (event: KeyboardEvent): void => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault()
            isPaletteOpen.value = !isPaletteOpen.value
        }
    }

    onMounted(() => {
        // `userAgentData` (Chromium only) isn't in TypeScript's DOM types yet.
        const { userAgentData } = navigator as Navigator & { userAgentData?: { platform?: string } }
        const platform = userAgentData?.platform ?? navigator.platform ?? ''
        shortcutLabel.value = /mac|iphone|ipad/i.test(platform) ? '⌘K' : 'Ctrl K'
        window.addEventListener('keydown', onGlobalKeydown)
    })

    onBeforeUnmount(() => window.removeEventListener('keydown', onGlobalKeydown))

    return { isPaletteOpen, shortcutLabel }
}
