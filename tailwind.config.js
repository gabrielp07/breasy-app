/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#389485",
                    light: "#5FBfb0",
                    dark: "#2c3f3c",
                },
                background: {
                    light: "#fafafa",
                    dark: "#16181d",
                },
                surface: {
                    dark: "#24272B",
                    light: "#ffffff",
                }
            },
            fontFamily: {
                display: ["Manrope", "sans-serif"],
            },
            boxShadow: {
                'glow': '0 0 20px rgba(56, 148, 133, 0.15)',
                'glow-hover': '0 0 30px rgba(56, 148, 133, 0.3)',
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'spin-slow': 'spin 12s linear infinite',
                'spin-reverse-slow': 'spin-reverse 15s linear infinite',
                'breathe': 'breathe 6s ease-in-out infinite',
                'fade-in': 'fadeIn 0.5s ease-out forwards',
            },
            keyframes: {
                'spin-reverse': {
                    '0%': { transform: 'rotate(360deg)' },
                    '100%': { transform: 'rotate(0deg)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                }
            }
        },
    },
    plugins: [],
}
