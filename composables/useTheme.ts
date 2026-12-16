import { computed, nextTick, onMounted } from 'vue'

export type Theme = 'light' | 'dark'

// Where the theme toggle was clicked; the new theme grows as a circle from there.
export interface ThemeOrigin {
    x: number
    y: number
}

// Keep in sync with the head script in nuxt.config.ts, which applies the saved theme before first paint.
const THEME_STORAGE_KEY = 'hussein-portfolio-theme'

export function useTheme() {
    // Shared state so the theme survives page changes (locale switch, notes).
    const theme = useState<Theme>('portfolio-theme', () => 'dark')
    const isDark = computed(() => theme.value === 'dark')

    const applyTheme = (nextTheme: Theme): void => {
        theme.value = nextTheme

        if (typeof document === 'undefined') {
            return
        }

        document.documentElement.style.colorScheme = nextTheme
        document.documentElement.classList.toggle('dark', nextTheme === 'dark')

        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
        }
    }

    // Grows the new theme as a circle from the toggle where the browser supports View Transitions.
    const toggleTheme = (origin?: ThemeOrigin): void => {
        const nextTheme: Theme = isDark.value ? 'light' : 'dark'
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (!document.startViewTransition || prefersReducedMotion) {
            applyTheme(nextTheme)
            return
        }

        const x = origin?.x ?? window.innerWidth / 2
        const y = origin?.y ?? 0
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
        const root = document.documentElement

        root.classList.add('theme-transition')
        const transition = document.startViewTransition(async () => {
            applyTheme(nextTheme)
            await nextTick()
        })

        transition.ready.then(() => {
            root.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 600, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
            )
        })
        transition.finished.finally(() => root.classList.remove('theme-transition'))
    }

    onMounted(() => {
        // The head script has already applied the theme before first paint; read it back.
        theme.value = document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    })

    return { theme, isDark, toggleTheme }
}
