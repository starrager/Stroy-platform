<template>
    <div class="app-shell">
        <aside class="sidebar">
            <div class="sidebar-brand">
                <div class="brand-symbol">▧</div>
                <div class="brand-name">СтройКонтур</div>
            </div>

            <div class="company-switch">
                <div class="company-avatar">С</div>
                <div class="company-info">
                    <strong>СеверСтрой</strong>
                    <span>Основная компания</span>
                </div>
                <span class="switch-arrow">⌄</span>
            </div>

            <div class="sidebar-label">РАБОЧИЙ КАБИНЕТ</div>

            <div class="sidebar-navigation">
                <template v-for="group in menu" :key="group.title">
                    <div v-if="group.title !== 'РАБОЧИЙ КАБИНЕТ'" class="sidebar-label group-label">
                        {{ group.title }}
                    </div>

                    <button
                        v-for="item in group.items"
                        :key="item.name"
                        class="nav-item"
                        :class="{ active: activeSection === item.name }"
                        @click="navigate(item.name)"
                    >
                        <span class="nav-icon">{{ item.icon }}</span>
                        <span>{{ item.name }}</span>
                        <span v-if="item.count" class="nav-count">{{ item.count }}</span>
                    </button>
                </template>
            </div>

            <div class="sidebar-bottom">
                <button
                    v-for="item in bottomMenu"
                    :key="item.name"
                    class="nav-item bottom-nav"
                    :class="{ active: activeSection === item.name }"
                    @click="navigate(item.name)"
                >
                    <span class="nav-icon">{{ item.icon }}</span>
                    {{ item.name }}
                </button>
            </div>

            <div class="sidebar-user">
                <div class="user-avatar">ИС</div>
                <div class="user-info">
                    <strong>Иван Соколов</strong>
                    <span>Администратор</span>
                </div>
                <span class="user-more">•••</span>
            </div>
        </aside>

        <main class="main-content">
            <header class="topbar">
                <div class="breadcrumbs">
                    <span>Кабинет</span>
                    <span class="breadcrumb-divider">/</span>
                    <strong>{{ activeSection }}</strong>
                </div>

                <div class="topbar-actions">
                    <button class="btn-primary" @click="openCreateModal">
                        <span>＋</span> Создать
                    </button>

                    <button class="icon-button notification-button" @click="showNotifications = !showNotifications">
                        ♧
                        <span class="notification-dot"></span>
                    </button>

                    <div v-if="showNotifications" class="notification-popover">
                        <strong>Уведомления</strong>
                        <p>У вас 3 просроченных этапа и 2 конфликта бронирования.</p>
                    </div>

                    <button class="profile-button">
                        <span class="profile-mini">ИС</span>
                        Иван Соколов
                        <span>⌄</span>
                    </button>
                </div>
            </header>

            <div class="page-content">
                <router-view />
            </div>
        </main>

        <Teleport to="body">
            <Transition name="modal">
                <div v-if="showCreateModal" class="modal-overlay" @click.self="closeCreateModal">
                    <div class="modal-card modal-card-wide">
                        <div class="modal-header">
                            <div>
                                <h3>Создать</h3>
                                <p>Выберите, что именно нужно создать</p>
                            </div>
                            <button class="modal-close" @click="closeCreateModal">✕</button>
                        </div>

                        <div class="modal-choices">
                            <button
                                v-for="option in choices"
                                :key="option.id"
                                class="choice-card"
                                :class="{ active: selectedChoice === option.id }"
                                @click="selectedChoice = option.id"
                            >
                                <span class="choice-icon">{{ option.icon }}</span>
                                <strong>{{ option.title }}</strong>
                                <span>{{ option.description }}</span>
                            </button>
                        </div>

                        <form v-if="selectedChoice" class="modal-form" @submit.prevent="createEntity">
                            <template v-if="selectedChoice === 1">
                                <div class="form-row">
                                    <label>
                                        Имя клиента *
                                        <input v-model="forms.request.name" type="text" placeholder="Иван Иванов" required>
                                    </label>
                                    <label>
                                        Телефон *
                                        <input v-model="forms.request.phone" type="tel" placeholder="+7 (__) ___-__-__" required>
                                    </label>
                                </div>
                                <label>
                                    Email *
                                    <input v-model="forms.request.email" type="email" placeholder="client@mail.ru" required>
                                </label>
                                <label>
                                    Сообщение *
                                    <textarea v-model="forms.request.message" rows="3" placeholder="Опишите задачу клиента" required></textarea>
                                </label>
                            </template>

                            <template v-if="selectedChoice === 2">
                                <label>
                                    Название объекта *
                                    <input v-model="forms.project.title" type="text" placeholder="ЖК «Северный»" required>
                                </label>
                                <label>
                                    Адрес *
                                    <input v-model="forms.project.address" type="text" placeholder="г. Казань, ул. Примерная, 1" required>
                                </label>
                                <div class="form-row">
                                    <label>
                                        Заказчик
                                        <input v-model="forms.project.customer" type="text" placeholder="ООО «Заказчик»">
                                    </label>
                                    <label>
                                        Статус
                                        <select v-model="forms.project.status">
                                            <option value="planned">Запланирован</option>
                                            <option value="in_progress">В работе</option>
                                            <option value="done">Завершён</option>
                                            <option value="paused">Приостановлен</option>
                                        </select>
                                    </label>
                                </div>
                            </template>

                            <template v-if="selectedChoice === 3">
                                <label>
                                    Название техники *
                                    <input v-model="forms.equipment.name" type="text" placeholder="Экскаватор CAT 320" required>
                                </label>
                                <div class="form-row">
                                    <label>
                                        Тип
                                        <input v-model="forms.equipment.type" type="text" placeholder="Экскаватор">
                                    </label>
                                    <label>
                                        Цена за день
                                        <input v-model="forms.equipment.pricePerDay" type="number" placeholder="15000">
                                    </label>
                                </div>
                                <div class="form-row">
                                    <label>
                                        Статус
                                        <select v-model="forms.equipment.status">
                                            <option value="available">Свободна</option>
                                            <option value="rented">В аренде</option>
                                            <option value="maintenance">На ТО</option>
                                        </select>
                                    </label>
                                    <label>
                                        Локация
                                        <input v-model="forms.equipment.location" type="text" placeholder="Казань">
                                    </label>
                                </div>
                            </template>

                            <template v-if="selectedChoice === 4">
                                <div class="form-row">
                                    <label>
                                        Имя сотрудника *
                                        <input v-model="forms.user.name" type="text" placeholder="Иван Петров" required>
                                    </label>
                                    <label>
                                        Роль
                                        <select v-model="forms.user.role">
                                            <option value="MANAGER">Менеджер</option>
                                            <option value="WORKER">Работник</option>
                                            <option value="VIEWER">Наблюдатель</option>
                                        </select>
                                    </label>
                                </div>
                                <label>
                                    Email *
                                    <input v-model="forms.user.email" type="email" placeholder="worker@company.ru" required>
                                </label>
                                <label>
                                    Пароль *
                                    <input v-model="forms.user.password" type="password" placeholder="Минимум 6 символов" required>
                                </label>
                            </template>

                            <div class="modal-actions">
                                <button type="button" class="btn-cancel" @click="closeCreateModal">Отмена</button>
                                <button type="submit" class="btn-primary" :disabled="creating">
                                    {{ creating ? 'Создание...' : 'Создать' }}
                                </button>
                            </div>
                        </form>

                        <div v-else class="modal-empty">
                            Нажмите на одну из плиток выше, чтобы выбрать тип
                        </div>
                    </div>
                </div>
            </Transition>
        </Teleport>
    </div>
</template>

<script setup lang="ts">
import {ref,reactive,onMounted,computed} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import axios from 'axios'

type MenuItem={name:string;icon:string;count?:string}
type MenuGroup={title:string;items:MenuItem[]}

const route=useRoute()
const router=useRouter()

const activeSection=computed<string>(()=>{
    const map:Record<string,string>={
        '/interface/overview':'Обзор',
        '/interface/requests':'Заявки',
        '/interface/projects':'Объекты',
        '/interface/equipment':'Техника',
        '/interface/teams':'Бригады'
    }
    return map[route.path]??'Обзор'
})

const showNotifications=ref<boolean>(false)
const showCreateModal=ref(false)
const creating=ref(false)
const selectedChoice=ref<number|null>(null)

const choices=[
    {id:1,icon:'▤',title:'Заявка',description:'Новый лид или обращение клиента'},
    {id:2,icon:'▧',title:'Объект',description:'Стройка, ремонт или проект'},
    {id:3,icon:'⚙',title:'Техника',description:'Единица парка техники'},
    {id:4,icon:'♙',title:'Сотрудник',description:'Добавить работника в компанию'}
]

const forms=reactive({
    request:{name:'',phone:'',email:'',message:''},
    project:{title:'',address:'',customer:'',status:'planned'},
    equipment:{name:'',type:'',pricePerDay:'',status:'available',location:''},
    user:{name:'',email:'',password:'',role:'WORKER'}
})

const menu:MenuGroup[]=[
    {
        title:'РАБОЧИЙ КАБИНЕТ',
        items:[
            {name:'Обзор',icon:'▦'},
            {name:'Заявки',icon:'▤'},
            {name:'Объекты',icon:'▧'},
            {name:'Техника',icon:'⚙'},
            {name:'Бригады',icon:'♙'}
        ]
    },
    {
        title:'УПРАВЛЕНИЕ',
        items:[
            {name:'Склад',icon:'▣'},
            {name:'Сметы',icon:'▤'},
            {name:'Аналитика',icon:'▥'}
        ]
    }
]

const bottomMenu:MenuItem[]=[
    {name:'Сайт компании',icon:'↗'},
    {name:'Настройки',icon:'⚙'},
    {name:'Системная тема',icon:'◐'}
]

const routesMap:Record<string,string>={
    'Обзор':'/interface/overview',
    'Заявки':'/interface/requests',
    'Объекты':'/interface/projects',
    'Техника':'/interface/equipment',
    'Бригады':'/interface/teams'
}

function navigate(name:string):void{
    const path=routesMap[name]
    if(path)router.push(path)
}

const resetForms=()=>{
    forms.request={name:'',phone:'',email:'',message:''}
    forms.project={title:'',address:'',customer:'',status:'planned'}
    forms.equipment={name:'',type:'',pricePerDay:'',status:'available',location:''}
    forms.user={name:'',email:'',password:'',role:'WORKER'}
}

const openCreateModal=()=>{
    selectedChoice.value=null
    resetForms()
    showCreateModal.value=true
}

const closeCreateModal=()=>{
    showCreateModal.value=false
}

const createEntity=async()=>{
    if(!selectedChoice.value)return
    creating.value=true

    const headers={Authorization:`Bearer ${localStorage.getItem('token')}`}

    try{
        if(selectedChoice.value===1){
            await axios.post('http://localhost:5178/requests/add',forms.request,{headers})
            window.dispatchEvent(new CustomEvent('requests:refresh'))
        }
        if(selectedChoice.value===2){
            await axios.post('http://localhost:5178/requests/projects',forms.project,{headers})
            window.dispatchEvent(new CustomEvent('projects:refresh'))
        }
        if(selectedChoice.value===3){
            await axios.post('http://localhost:5178/requests/equipment',{
                ...forms.equipment,
                pricePerDay:forms.equipment.pricePerDay?Number(forms.equipment.pricePerDay):null
            },{headers})
            window.dispatchEvent(new CustomEvent('equipment:refresh'))
        }
        if(selectedChoice.value===4){
            await axios.post('http://localhost:5178/requests/users',forms.user,{headers})
            window.dispatchEvent(new CustomEvent('users:refresh'))
        }
        showCreateModal.value=false
    }catch(error){
        console.error(error)
        alert('Ошибка при создании')
    }finally{
        creating.value=false
    }
}

onMounted(()=>{
    if(route.path==='/interface'||route.path==='/interface/'){
        router.replace('/interface/overview')
    }
})
</script>

<style scoped src="@/assets/styles/interface.css"></style>