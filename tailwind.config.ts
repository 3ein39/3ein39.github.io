export default {
    // The theme is a class on <html>, set before first paint by the head script in nuxt.config.ts.
    darkMode: 'class',
    // Shared class tokens live in constants/theme.ts; the Nuxt module doesn't scan that folder by default.
    content: ['./constants/**/*.{js,ts}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Space Grotesk"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
                arabic: ['"IBM Plex Sans Arabic"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
            },
            // The palette lives in CSS variables (assets/css/main.css) so one class works in both themes.
            colors: Object.fromEntries(
                ['page', 'raised', 'line', 'ink', 'muted', 'signal', 'signal-ink', 'on-signal', 'pollen', 'pollen-ink', 'coral', 'coral-ink']
                    .map((name) => [name, `rgb(var(--c-${name}) / <alpha-value>)`]),
            ),
        },
    },
}
