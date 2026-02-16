/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'theme-bg': '#0f172a', // Slate 900
                'theme-card': '#1e293b', // Slate 800
                'theme-accent': '#8b5cf6', // Violet 500
                'neon-pink': '#ec4899',
                'neon-blue': '#3b82f6',
                'neon-cyan': '#06b6d4',
                'panel-bg': '#1e293b', // Match card
            },
            fontFamily: {
                mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', "Liberation Mono", "Courier New", 'monospace'],
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        },
    },
    plugins: [],
}
