import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-inter)'],
                space: ['var(--font-space-grotesk)'],
                mono: ['var(--font-jetbrains-mono)'],
                tech: ['var(--font-share-tech-mono)'],
                rajdhani: ['var(--font-rajdhani)'],
            },
            colors: {
                bg: {
                    primary: '#050508',
                    secondary: '#0a0a12',
                    card: 'rgba(0, 243, 255, 0.03)',
                    'card-hover': 'rgba(0, 243, 255, 0.07)',
                    glass: 'rgba(0, 243, 255, 0.02)',
                },
                text: {
                    primary: '#e0e0f0',
                    secondary: '#8a8aaa',
                    muted: '#55556e',
                },
                accent: {
                    purple: '#bc13fe',
                    cyan: '#00f3ff',
                    pink: '#FF0055',
                    green: '#00FF41',
                }
            },
            backgroundImage: {
                'gradient-main': 'linear-gradient(135deg, #bc13fe, #00f3ff)',
                'gradient-hover': 'linear-gradient(135deg, #d44fff, #33f6ff)',
                'gradient-text-color': 'linear-gradient(135deg, #d44fff, #00f3ff, #bc13fe)',
            }
        },
    },
    plugins: [],
};

export default config;