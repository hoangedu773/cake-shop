import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#C0A062",
                background: {
                    light: "#FFF8F0",
                    dark: "#2a231c",
                },
                text: {
                    light: "#333333",
                    dark: "#F5EBE0",
                },
            },
            fontFamily: {
                heading: ["var(--font-playfair-display)", "serif"],
                body: ["var(--font-montserrat)", "sans-serif"],
            },
        },
    },
    plugins: [],
};
export default config;
