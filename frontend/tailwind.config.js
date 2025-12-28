/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#10B981', // Emerald 500
                    dark: '#047857',    // Emerald 700
                    light: '#6EE7B7',   // Emerald 300
                },
                secondary: {
                    DEFAULT: '#F59E0B', // Amber 500 (Treasure Gold)
                    dark: '#B45309',    // Amber 700
                },
                background: '#F0FDF4', // Very light mint tint
                surface: '#FFFFFF',
                text: '#111827',       // Gray 900
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
