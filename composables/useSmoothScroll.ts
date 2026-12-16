// Native smooth scrolling; sections carry `scroll-mt-*` so the fixed header never covers them.
export function useSmoothScroll() {
    const scrollTo = (selector: string): void => {
        if (typeof window === 'undefined') {
            return
        }

        const target = document.querySelector(selector)
        if (!target) {
            return
        }

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
    }

    const onAnchorClick = (event: Event, selector: string): void => {
        event.preventDefault()
        scrollTo(selector)
    }

    return { scrollTo, onAnchorClick }
}
