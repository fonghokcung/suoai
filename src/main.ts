import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import { createWebHashHistory, createRouter } from 'vue-router'

import WebHID from './pages/WebHID.vue'
import MD from './pages/MD.vue'
import DeepChild from './pages/DeepChild.vue'
import FrontBack from './pages/FrontBack.vue'
import Three from './pages/Three.vue'

const routes = [
    {
        path: '/', component: WebHID, meta: {
            zh: '一·Web HID'
        }
    },
    { path: '/md', component: MD, meta: { zh: '二·页面自适应' } },
    { path: '/DeepChild', component: DeepChild, meta: { zh: '三·多级页面传值' } },
    { path: '/FrontBack', component: FrontBack, meta: { zh: '四·全栈方向' } },
    { path: '/Three', component: Three, meta: { zh: '五·3D渲染到网页' } },
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
})

createApp(App).use(router).mount('#app')
