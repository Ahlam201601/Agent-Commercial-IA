/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'souk-emerald': '#065f46',
                'souk-gold': '#d97706',
                'souk-crimson': '#991b1b',
                'souk-sand': '#fef3c7',
            },
            backgroundImage: {
                'zellige-pattern': "url('https://www.transparenttextures.com/patterns/cubes.png')",
            }
        },
    },
    plugins: [],
}
