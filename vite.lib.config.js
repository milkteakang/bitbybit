// 순수 HTML 에서 <link>/<script> 로 쓰는 배포물: dist/lib/bitbybit.css, bitbybit.js, 폰트
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [tailwindcss()]
    , base: './'
    , publicDir: false
    , build: {
        outDir: 'dist/lib'
        , assetsInlineLimit: 0
        , modulePreload: false
        , cssCodeSplit: false   // CSS 를 JS 에 주입하지 않고 파일로 뽑는다
        , rollupOptions: {
            input: 'src/lib/index.js'
            , output: {
                format: 'iife'   // file:// 로 연 HTML 에서도 동작
                , entryFileNames: 'bitbybit.js'
                , assetFileNames: a => a.names[0]?.endsWith('.css') ? 'bitbybit.css' : 'fonts/[name][extname]'
            }
        }
    }
})
