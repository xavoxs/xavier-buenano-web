/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        // Marca "Realista Marino" (web/XBStack Realista Marino Lujo.html)
        obsidian: {
          950: '#03060D', // abismo · base web
          900: '#081024', // panel
          850: '#0B1630',
        },
        marino: { 900: '#060D1F', 700: '#15264D' },
        // ponytail: cyan/blue remapeados a oro y LED ámbar para no tocar ~80 clases; renombrar si se mezclan con cian real
        cyan: { 300: '#F3D27E', 400: '#E9C46A', 500: '#D9A94A', 600: '#B07A2A' },
        blue: { 400: '#FFC266', 500: '#FFB347', 600: '#F08A1C' },
        cyanbrand: {
          400: '#38BDF8',
          500: '#0EA5E9',
        },
        goldbrand: {
          400: '#F5B544',
          500: '#F59E0B',
        }
      }
    },
  },
  plugins: [],
};
