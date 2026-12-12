/** @type {import('tailwindcss').Config} */
export default {
    // The theme is a class on <html>, set before first paint by the head script in nuxt.config.js.
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Geist', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
                arabic: ['"Playpen Sans Arabic"', 'Geist', 'system-ui', 'sans-serif'],
            },
        },
    },
}
