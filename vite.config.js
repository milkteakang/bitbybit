import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { layout, PAGES } from './src/site/layout.js'

export default defineConfig({
    plugins: [layout(), tailwindcss()]
    , base: './'
    , appType: 'mpa'
    , build: { rollupOptions: { input: PAGES } }
    , server: { port: 5432, strictPort: true }
    , preview: { port: 5432, strictPort: true }
})
