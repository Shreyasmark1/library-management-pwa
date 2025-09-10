import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { VitePWA } from 'vite-plugin-pwa'
import path from "path"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // This tells the plugin to automatically update the service worker
      registerType: 'autoUpdate',

      // The manifest object contains key information about your PWA
      manifest: {
        name: 'Library Management App',
        short_name: 'LMA',
        description: 'A description for my awesome PWA',
        theme_color: '#ffffff',
        // The icons array tells the browser what images to use
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },

      // Workbox is the library used to generate the service worker.
      // This configuration tells it which files to cache for offline use.
      workbox: {
        globPatterns: ['**/*.{js,ts,css,html,ico,png,svg}'],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
