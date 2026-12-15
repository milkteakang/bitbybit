import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import 'pretendard/dist/web/variable/pretendardvariable.css'
import './styles/main.css'
import App from './App.vue'
import { routes } from './routes.js'

const router = createRouter({
    history: createWebHashHistory()
    , routes
    , scrollBehavior: () => ({ top: 0 })
})
createApp(App).use(router).mount('#app')
