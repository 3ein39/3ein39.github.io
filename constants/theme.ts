// One cool-neutral palette with a single emerald accent. Every token carries both
// themes through Tailwind's `dark:` variant, so the server-rendered HTML is correct
// for either theme and the inline head script (nuxt.config.ts) picks one before paint.
export const themeStyles = {
    page: 'bg-[#f5f5f7] text-[#1d1d1f] dark:bg-black dark:text-[#f5f5f7]',
    text: 'text-[#1d1d1f] dark:text-[#f5f5f7]',
    surface: 'bg-white ring-1 ring-inset ring-black/[0.05] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_rgba(0,0,0,0.04)] dark:bg-[#111113] dark:ring-white/[0.07] dark:shadow-none',
    card: 'bg-[#f5f5f7] ring-1 ring-inset ring-black/[0.04] dark:bg-black/30 dark:ring-white/[0.06]',
    glass: 'bg-white/70 ring-1 ring-inset ring-black/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_32px_rgba(0,0,0,0.08)] dark:bg-[#1c1c1e]/70 dark:ring-white/[0.08] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_32px_rgba(0,0,0,0.45)]',
    glassStrong: 'bg-white/85 ring-1 ring-inset ring-black/[0.06] shadow-[0_32px_80px_rgba(0,0,0,0.18)] dark:bg-[#1c1c1e]/85 dark:ring-white/[0.1] dark:shadow-[0_32px_80px_rgba(0,0,0,0.6)]',
    scrim: 'bg-black/20 dark:bg-black/60',
    textMuted: 'text-[#6e6e73] dark:text-[#a1a1a6]',
    accentText: 'text-[#0b7a55] dark:text-[#6fd6a6]',
    accentBg: 'bg-[#0b7a55] dark:bg-[#6fd6a6]',
    accentSoft: 'bg-[#0b7a55]/[0.08] text-[#0b7a55] dark:bg-[#6fd6a6]/10 dark:text-[#6fd6a6]',
    gradientText: 'from-[#0b7a55] via-[#2a9d74] to-[#1d1d1f] dark:from-[#6fd6a6] dark:via-[#b6ecd3] dark:to-[#f5f5f7]',
    primaryButton: 'bg-[#0b7a55] text-white hover:bg-[#09684a] dark:bg-[#6fd6a6] dark:text-[#04130c] dark:hover:bg-[#8fe3bd]',
    secondaryButton: 'bg-black/[0.05] text-[#1d1d1f] hover:bg-black/[0.09] dark:bg-white/[0.08] dark:text-[#f5f5f7] dark:hover:bg-white/[0.14]',
    focusRing: 'focus-visible:ring-[#0b7a55]/60 focus-visible:ring-offset-[#f5f5f7] dark:focus-visible:ring-[#6fd6a6]/70 dark:focus-visible:ring-offset-black',
    navLink: 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:text-[#f5f5f7]',
    navActive: 'bg-black/[0.07] dark:bg-white/[0.12]',
    chip: 'bg-black/[0.045] text-[#424245] dark:bg-white/[0.07] dark:text-[#c7c7cc]',
    input: 'bg-white text-[#1d1d1f] ring-1 ring-inset ring-black/[0.08] placeholder:text-[#86868b] focus:ring-[#0b7a55]/50 dark:bg-[#111113] dark:text-[#f5f5f7] dark:ring-white/[0.1] dark:placeholder:text-[#8e8e93] dark:focus:ring-[#6fd6a6]/60',
    placeholder: 'placeholder:text-[#86868b] dark:placeholder:text-[#8e8e93]',
    divider: 'border-black/[0.08] dark:border-white/[0.08]',
    paletteActive: 'bg-black/[0.05] dark:bg-white/[0.08]',
    rail: 'bg-black/[0.08] dark:bg-white/[0.1]',
    dot: 'border-[#0b7a55] bg-[#f5f5f7] dark:border-[#6fd6a6] dark:bg-black',
    // Theme-dependent values used inside inline styles come from CSS variables (assets/css/main.css).
    spotlight: 'var(--spotlight)',
    backdrop: 'bg-[radial-gradient(60%_50%_at_50%_0%,rgba(11,122,85,0.08),transparent_70%)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgba(111,214,166,0.12),transparent_70%)]',
    contactGlow: 'bg-[radial-gradient(80%_70%_at_0%_0%,rgba(11,122,85,0.08),transparent_60%)] dark:bg-[radial-gradient(80%_70%_at_0%_0%,rgba(111,214,166,0.14),transparent_60%)]',
}

export type ThemeStyles = typeof themeStyles
