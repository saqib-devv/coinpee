/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            fontFamily: {
                serif: ['var(--font-serif)', 'Georgia', 'serif'],
                sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
            },
            colors: {
                'cream': '#faf8f6',
                'charcoal': '#2a2a2a',
                'stone': '#7a7a7a',
                'gold': '#c9a961',
                'rose': '#b8999a',
                'border': '#e8e3df',
            },
            spacing: {
                'xs': '0.5rem',
                'sm': '1rem',
                'md': '1.5rem',
                'lg': '2rem',
                'xl': '3rem',
                '2xl': '4rem',
                '3xl': '6rem',
            },
            lineHeight: {
                'tight': '1.2',
                'snug': '1.375',
                'normal': '1.6',
                'relaxed': '1.75',
                'loose': '2',
            },
            backgroundColor: {
                'primary': 'rgb(var(--color-bg-primary, 250 248 246) / <alpha-value>)',
                'secondary': 'rgb(var(--color-bg-secondary, 255 255 255) / <alpha-value>)',
            },
            textColor: {
                'primary': 'rgb(var(--color-text-primary, 42 42 42) / <alpha-value>)',
                'secondary': 'rgb(var(--color-text-secondary, 122 122 122) / <alpha-value>)',
                'accent': 'rgb(var(--color-accent, 201 169 97) / <alpha-value>)',
            },
            borderColor: {
                'primary': 'rgb(var(--color-border-primary, 232 227 223) / <alpha-value>)',
            },
            boxShadow: {
                'soft': '0 1px 3px rgba(0, 0, 0, 0.05)',
                'subtle': '0 4px 12px rgba(0, 0, 0, 0.08)',
            },
            transition: {
                'smooth': 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                'gentle': 'all 0.5s ease-in-out',
            },
            animation: {
                'fadeIn': 'fadeIn 0.6s ease-in-out',
                'slideUp': 'slideUp 0.6s ease-out',
                'pulse-subtle': 'pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(24px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'pulse-subtle': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.8' },
                },
            },
        },
    },
    plugins: [],
}