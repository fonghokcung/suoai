import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import { createWebHashHistory, createRouter } from 'vue-router'

import WebHID from './pages/WebHID.vue'
import DeepChild from './pages/DeepChild.vue'

const routes = [
    {
        path: '/', component: WebHID, meta: {
            zh: 'Web HID'
        }
    },
    { path: '/DeepChild', component: DeepChild, meta: { zh: '三·多级页面传值' } },
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
})

createApp(App).use(router).mount('#app')
