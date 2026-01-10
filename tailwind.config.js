/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    500: '#0ea5e9', // Sky blue for primary
                    600: '#0284c7',
                    900: '#0c4a6e',
                },
                paper: '#fdfbf7', // Warm paper-like background
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                marathi: ['Mukta', 'sans-serif'], // Placeholder for Marathi font
            },
            boxShadow: {
                'tactile': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                'tactile-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            }
        },
    },
    plugins: [],
}
