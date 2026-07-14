/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#1e3a8a', // Dark blue
                secondary: '#60a5fa', // Light blue (was Amber)
                dark: '#1f2937', // Gray 800
                light: '#f8fafc', // Slate 50 (Very light gray/white)
            },
            keyframes: {
                'fade-in-down': {
                    '0%': { opacity: '0', transform: 'translateY(-20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            },
            animation: {
                'fade-in-down': 'fade-in-down 1s ease-out',
            }
        },
    },
    plugins: [],
}
