// Class tokens for the palette in DESIGN.md. Colours are CSS variables that switch with the
// `dark` class on <html> (set before first paint by the head script in nuxt.config.ts), so
// these classes need no `dark:` variants.
export const themeStyles = {
    page: 'bg-page text-ink',
    text: 'text-ink',
    textMuted: 'text-muted',
    // Raised planes: cards, menus. Flat, with a hairline instead of a shadow.
    surface: 'bg-raised ring-1 ring-inset ring-line',
    card: 'bg-page ring-1 ring-inset ring-line',
    bar: 'bg-page/95 border-b border-line',
    floating: 'bg-raised ring-1 ring-inset ring-line shadow-[0_24px_64px_rgb(0_0_0/0.35)]',
    scrim: 'bg-page/70',
    // Cyan is the only clickable colour.
    accentText: 'text-signal-ink',
    accentBg: 'bg-signal',
    accentSoft: 'bg-signal/10 text-signal-ink',
    // Pollen marks data (dates, numbers); coral marks editorial moments.
    dataText: 'text-pollen-ink',
    editorialText: 'text-coral-ink',
    primaryButton: 'bg-signal text-on-signal hover:bg-signal/85',
    secondaryButton: 'bg-ink/[0.06] text-ink hover:bg-ink/[0.11]',
    focusRing: 'focus-visible:ring-signal-ink/70 focus-visible:ring-offset-page',
    navLink: 'text-muted hover:text-ink',
    navActive: 'text-ink',
    chip: 'bg-ink/[0.05] text-muted',
    input: 'bg-page text-ink ring-1 ring-inset ring-line placeholder:text-muted/70 focus:ring-signal-ink/60',
    placeholder: 'placeholder:text-muted/70',
    divider: 'border-line',
    paletteActive: 'bg-ink/[0.06]',
    rail: 'bg-line',
    railFill: 'bg-pollen',
    dot: 'border-pollen bg-page',
}

export type ThemeStyles = typeof themeStyles
