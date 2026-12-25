import { createRouter, createWebHistory } from 'vue-router'
import MainPage from '../views/MainPage.vue'
import InfoPage from '../views/InfoPage.vue'
import InterfacePage from '../components/InterfacePage.vue'
import LoginPage from '@/views/LoginPage.vue'
import OverviewSection from '@/components/interface/OverviewSection.vue'
import RequestsSection from '@/components/interface/RequestsSection.vue'
import ProjectsSection from '@/components/interface/ProjectsSection.vue'
import EquipmentSection from '@/components/interface/EquipmentSection.vue'
import TeamsSection from '@/components/interface/TeamsSection.vue'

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
            component:InterfacePage,
            children:[
                {path:'',redirect:'/interface/overview'},
                {path:'overview',component:OverviewSection},
                {path:'requests',component:RequestsSection},
                {path:'projects',component:ProjectsSection},
                {path:'equipment',component:EquipmentSection},
                {path:'teams',component:TeamsSection}
            ]
        },
        {
            path:'/login',
            component:LoginPage
        }
    ]
})

export default router