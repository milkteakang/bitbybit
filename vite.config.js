import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [tailwindcss()]
    , server: {
        port: 4321
        , strictPort: true
    }
    , preview: {
        port: 4321
        , strictPort: true
    }
    , build: {
        outDir: 'site-dist'
        , rollupOptions: {
            input: {
                index: resolve(import.meta.dirname, 'index.html')
                , components: resolve(import.meta.dirname, 'pages/components.html')
                , landing: resolve(import.meta.dirname, 'pages/landing.html')
                , dashboard: resolve(import.meta.dirname, 'pages/dashboard.html')
                , auth: resolve(import.meta.dirname, 'pages/auth.html')
            }
        }
    }
})
