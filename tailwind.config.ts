export default {
    // The theme is a class on <html>, set before first paint by the head script in nuxt.config.ts.
    darkMode: 'class',
    // Shared class tokens live in constants/theme.ts; the Nuxt module doesn't scan that folder by default.
    content: ['./constants/**/*.{js,ts}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Geist', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
                arabic: ['"Playpen Sans Arabic"', 'Geist', 'system-ui', 'sans-serif'],
            },
        },
    },
}
