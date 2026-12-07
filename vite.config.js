import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import tailwindScrollbar from 'tailwind-scrollbar'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    include: [
      'react',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      'react-dom',
      'react-dom/client',
      'react-router-dom',
      '@gsap/react',
      'axios',
      'gsap',
      'gsap/ScrollTrigger',
      'lenis/react',
      'prop-types',
      'react-toastify',
    ],
  },
  plugins: [react(), tailwindcss(
    {
      content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html"
      ],
      theme: {
        extend: {
          fontFamily: {
            'sans': ['Inter', 'sans-serif'],
            'serif': ['Merriweather', 'serif'],
            'mono': ['Fira Code', 'monospace'],
          },
        },
      },
      plugins: [
        tailwindScrollbar
      ],
    }
  )],
   
})
