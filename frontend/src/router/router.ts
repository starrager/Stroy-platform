import { createRouter, createWebHistory } from 'vue-router'
import MainPage from '../views/MainPage.vue'
import InfoPage from '../views/InfoPage.vue'
import InterfacePage from '@/views/InterfacePage.vue'
import LoginPage from '@/views/LoginPage.vue'

const router=createRouter({
    history:createWebHistory(import.meta.env.BASE_URL),
    routes:[
        {
            path:'/',
            component:MainPage
        },
        {
            path:'/info',
            component:InfoPage
        },
        {
            path:'/interface',
            component:InterfacePage
        },
        {
            path:'/login',
            component:LoginPage
        }
    ]
})

export default router