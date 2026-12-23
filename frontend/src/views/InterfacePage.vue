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
                <span>＋</span> Новая заявка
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
            <template v-if="activeSection === 'Обзор'">
            <div class="page-heading">
                <div>
                <h1>Обзор бизнеса</h1>
                <p>{{ pageDescriptions[activeSection] }}</p>
                </div>

                <button class="date-filter">
                ▦ {{ period }} <span>⌄</span>
                </button>
            </div>

            <section class="stats-grid">
                <article v-for="stat in stats" :key="stat.label" class="stat-card">
                <div class="stat-header">
                    <span>{{ stat.label }}</span>
                    <span class="stat-icon">{{ stat.icon }}</span>
                </div>
                <div class="stat-value">{{ stat.value }}</div>
                <div class="stat-footer">
                    <span :class="['stat-change', stat.color]">↗ {{ stat.change }}</span>
                    <span>{{ stat.note }}</span>
                </div>
                </article>
            </section>

            <section class="analytics-grid">
                <article class="panel chart-panel">
                <div class="panel-header">
                    <div>
                    <h2>Динамика заявок</h2>
                    <p>Всего за период: 128</p>
                    </div>
                    <button class="small-select">Все заявки⌄</button>
                </div>

                <div class="chart-legend">
                    <span><i></i> Количество заявок</span>
                </div>

                <div class="chart-container">
                    <div class="chart-y-labels">
                    <span>150</span>
                    <span>100</span>
                    <span>50</span>
                    <span>0</span>
                    </div>

                    <svg class="line-chart" viewBox="0 0 700 190" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#ff6936" stop-opacity=".22" />
                        <stop offset="100%" stop-color="#ff6936" stop-opacity="0" />
                        </linearGradient>
                    </defs>

                    <g class="chart-grid-lines">
                        <line x1="0" y1="10" x2="700" y2="10" />
                        <line x1="0" y1="65" x2="700" y2="65" />
                        <line x1="0" y1="120" x2="700" y2="120" />
                        <line x1="0" y1="175" x2="700" y2="175" />
                    </g>

                    <path
                        d="M0 128 L48 113 L96 127 L145 95 L195 108 L245 85 L295 103 L345 76 L395 90 L445 53 L495 77 L545 39 L595 69 L645 26 L700 12 L700 180 L0 180 Z"
                        fill="url(#chartFill)"
                    />

                    <path
                        d="M0 128 L48 113 L96 127 L145 95 L195 108 L245 85 L295 103 L345 76 L395 90 L445 53 L495 77 L545 39 L595 69 L645 26 L700 12"
                        fill="none"
                        stroke="#ff6936"
                        stroke-width="3"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        vector-effect="non-scaling-stroke"
                    />
                    </svg>
                </div>

                <div class="chart-x-labels">
                    <span>1 дек.</span>
                    <span>4 дек.</span>
                    <span>7 дек.</span>
                    <span>10 дек.</span>
                    <span>13 дек.</span>
                    <span>16 дек.</span>
                    <span>19 дек.</span>
                </div>
                </article>

                <article class="panel funnel-panel">
                <div class="panel-header">
                    <div>
                    <h2>Воронка заявок</h2>
                    <p>Конверсия по этапам</p>
                    </div>
                    <span class="funnel-total">128</span>
                </div>

                <div v-for="stage in stages" :key="stage.name" class="funnel-item">
                    <div class="funnel-label">
                    <span>{{ stage.name }}</span>
                    <strong>{{ stage.count }}</strong>
                    </div>
                    <div class="funnel-track">
                    <div class="funnel-progress" :style="{ width: stage.width + '%' }"></div>
                    </div>
                </div>

                <div class="funnel-bottom">
                    <span>Общая конверсия</span>
                    <strong>28,1%</strong>
                </div>
                </article>
            </section>

            <section class="attention-section">
                <div class="section-title-row">
                <h2>Требует внимания</h2>
                <span class="section-counter">12 событий</span>
                </div>

                <div class="attention-grid">
                <article v-for="item in attention" :key="item.title" class="attention-card">
                    <div :class="['attention-icon', item.color]">
                    {{ item.icon }}
                    </div>

                    <div class="attention-info">
                    <strong>{{ item.title }}</strong>
                    <span>{{ item.description }}</span>
                    </div>

                    <strong class="attention-count">{{ item.count }}</strong>
                    <span class="attention-arrow">›</span>
                </article>
                </div>
            </section>

            <section class="panel requests-panel">
                <div class="requests-heading">
                <div>
                    <h2>Последние заявки</h2>
                    <p>Последние обращения клиентов</p>
                </div>

                <button class="all-requests" @click="navigate('Заявки')">
                    Все заявки →
                </button>
                </div>

                <div class="table-toolbar">
                <input
                    v-model="search"
                    class="table-search"
                    placeholder="⌕  Поиск по клиенту, объекту или номеру..."
                />

                <select v-model="statusFilter" class="table-filter">
                    <option>Все заявки</option>
                    <option>Новая</option>
                    <option>В работе</option>
                    <option>Смета отправлена</option>
                    <option>Договор</option>
                </select>
                </div>

                <div class="table-scroll">
                <table class="requests-table">
                    <thead>
                    <tr>
                        <th>Номер</th>
                        <th>Клиент</th>
                        <th>Объект</th>
                        <th>Статус</th>
                        <th>Телефон</th>
                        <th>Создана</th>
                        <th>Почта</th>
                    </tr>
                    </thead>

                    <tbody>
                    <tr
                        v-for="request in filteredRequests"
                        :key="request.id"
                    >
                        <td class="request-id">{{ request.id }}</td>
                        <td class="client-name">{{ request.name }}</td>
                        <td>{{ request.message }}</td>
                        <td>
                        <span
                            class="status-badge"
                            :class="{
                            'status-new': request.status === 'Новая',
                            'status-work': request.status === 'В работе',
                            'status-estimate': request.status === 'Смета отправлена',
                            'status-contract': request.status === 'Договор'
                            }"
                        >
                            {{ request.status }}
                        </span>
                        </td>
                        <td>{{ request.phone }}</td>
                        <td>{{ formatDate(request.createdAt) }}</td>
                        <td class="next-step">{{ request.email }}</td>
                        <td>
                            <div class="actions-cell">
                                <select
                                    v-model="request.status"
                                    class="status-select"
                                    :class="{
                                        'status-new':request.status==='new',
                                        'status-work':request.status==='in_progress',
                                        'status-estimate':request.status==='done',
                                        'status-contract':request.status==='contract',
                                        'status-archived':request.status==='archived'
                                    }"
                                    @change="updateStatus(request.id,request.status)"
                                >
                                    <option value="new">Новая</option>
                                    <option value="in_progress">В работе</option>
                                    <option value="done">Выполнена</option>
                                    <option value="archived">Архив</option>
                                </select>
                            
                                <button
                                    class="action-delete"
                                    title="Удалить заявку"
                                    @click="deleteRequest(request.id)"
                                >
                                    ✕
                                </button>
                            </div>
                        </td>
                    </tr>

                    <tr v-if="filteredRequests.length === 0">
                        <td colspan="7" class="empty-state">Заявки не найдены</td>
                    </tr>
                    </tbody>
                </table>
                </div>
            </section>
            </template>

            <section v-else class="placeholder-page">
            <div class="placeholder-icon">▦</div>
            <h1>{{ activeSection }}</h1>
            <p>{{ pageDescriptions[activeSection] }}</p>
            <div class="placeholder-card">
                <strong>Раздел {{ activeSection.toLowerCase() }}</strong>
                <span>Рабочее пространство раздела подготовлено.</span>
                <button class="btn-primary" @click="navigate('Обзор')">
                Вернуться к обзору
                </button>
            </div>
            </section>
            <Teleport to="body">
                <Transition name="modal">
                    <div v-if="showCreateModal" class="modal-overlay" @click.self="showCreateModal=false">
                        <div class="modal-card">
                            <div class="modal-header">
                                <div>
                                    <h3>Новая заявка</h3>
                                    <p>Заполните данные клиента</p>
                                </div>
                                <button class="modal-close" @click="showCreateModal=false">✕</button>
                            </div>
                        
                            <form class="modal-form" @submit.prevent="createRequest">
                                <div class="form-row">
                                    <label>
                                        Имя клиента *
                                        <input v-model="newRequest.name" type="text" placeholder="Иван Иванов" required>
                                    </label>
                                    <label>
                                        Телефон *
                                        <input v-model="newRequest.phone" type="tel" placeholder="+7 (__) ___-__-__" required>
                                    </label>
                                </div>
                            
                                <label>
                                    Email *
                                    <input v-model="newRequest.email" type="email" placeholder="client@mail.ru" required>
                                </label>
                            
                                <label>
                                    Сообщение *
                                    <textarea v-model="newRequest.message" rows="4" placeholder="Опишите задачу клиента" required></textarea>
                                </label>
                            
                                <div class="modal-actions">
                                    <button type="button" class="btn-cancel" @click="showCreateModal=false">Отмена</button>
                                    <button type="submit" class="btn-primary" :disabled="creating">
                                        {{ creating ? 'Создание...' : 'Создать заявку' }}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </Transition>
            </Teleport>
        </div>
        </main>
    </div>
</template>

<script setup lang="ts">
import {ref,computed,onMounted} from 'vue'
import axios from 'axios'

type MenuItem={name:string;icon:string;count?:string}
type MenuGroup={title:string;items:MenuItem[]}
type Stat={label:string;value:string;change:string;note:string;icon:string;color:string}
type Stage={name:string;count:number;width:number}
type AttentionItem={icon:string;title:string;description:string;count:number;color:string}
type RequestItem={id:number;name:string;message:string;status:string;phone:string;createdAt:string;email:string}

const activeSection=ref<string>('Обзор')
const period=ref<string>('1–19 дек. 2026')
const search=ref<string>('')
const statusFilter=ref<string>('Все заявки')
const showNotifications=ref<boolean>(false)
const showCreateModal=ref(false)
const creating=ref(false)
const newRequest=ref({
    name:'',
    phone:'',
    email:'',
    message:''
})

const openCreateModal=()=>{
    newRequest.value={name:'',phone:'',email:'',message:''}
    showCreateModal.value=true
}

const formatDate=(iso:string)=>new Date(iso).toLocaleString('ru-RU',{
    day:'2-digit',
    month:'short',
    hour:'2-digit',
    minute:'2-digit'
})

const menu:MenuGroup[]=[
    {
        title:'РАБОЧИЙ КАБИНЕТ',
        items:[
            {name:'Обзор',icon:'▦'},
            {name:'Заявки',icon:'▤',count:'12'},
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

const stats:Stat[]=[
    {
        label:'Новые заявки',
        value:'128',
        change:'+18,4%',
        note:'по сравнению с прошлым месяцем',
        icon:'▤',
        color:'orange'
    },
    {
        label:'Конверсия в договор',
        value:'28,1%',
        change:'+2,6%',
        note:'28 из 128 заявок',
        icon:'↗',
        color:'green'
    },
    {
        label:'Активные объекты',
        value:'12',
        change:'3 новых',
        note:'за последние 30 дней',
        icon:'▧',
        color:'blue'
    },
    {
        label:'Загрузка техники',
        value:'76%',
        change:'+8,2%',
        note:'парк техники загружен',
        icon:'⚙',
        color:'purple'
    }
]

const stages:Stage[]=[
    {name:'Получено',count:128,width:100},
    {name:'Квалифицировано',count:96,width:75},
    {name:'Смета отправлена',count:62,width:48},
    {name:'Договор заключён',count:36,width:28}
]

const attention:AttentionItem[]=[
    {
        icon:'♙',
        title:'Без ответственного',
        description:'Требуют назначения менеджера',
        count:7,
        color:'orange'
    },
    {
        icon:'◷',
        title:'Просроченные этапы',
        description:'Нужна проверка сроков',
        count:3,
        color:'red'
    },
    {
        icon:'⚠',
        title:'Конфликт бронирования',
        description:'Проверить занятость техники',
        count:2,
        color:'yellow'
    }
]

const requests=ref<RequestItem[]>([])

const filteredRequests=computed<RequestItem[]>(()=>{
    return requests.value.filter((request:RequestItem)=>{
        const matchesSearch=[
            request.id,
            request.name,
            request.message,
            request.phone
        ].join(' ').toLowerCase().includes(search.value.toLowerCase())

        const matchesStatus=
            statusFilter.value==='Все заявки'||
            request.status===statusFilter.value

        return matchesSearch&&matchesStatus
    })
})

const pageDescriptions:Record<string,string>={
    'Обзор':'Основные показатели и состояние бизнеса',
    'Заявки':'Управление обращениями и клиентами',
    'Объекты':'Контроль строительных объектов',
    'Техника':'Управление парком строительной техники',
    'Бригады':'Сотрудники и строительные бригады',
    'Склад':'Материалы и складские остатки',
    'Сметы':'Расчёты стоимости строительных работ',
    'Аналитика':'Отчёты и показатели бизнеса',
    'Сайт компании':'Публичная страница вашей компании',
    'Настройки':'Настройки рабочего пространства',
    'Системная тема':'Внешний вид интерфейса'
}

function navigate(name:string):void{
    activeSection.value=name
}

const getRequests=async()=>{
    try{
        const response=await axios.get('http://localhost:5178/requests',{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })

        requests.value=response.data
    }catch(error){
        console.error(error)
        alert('Error getting requests')
    }
}

// const getUser=async()=>{
//     try{
        
//     }catch(error){
//         console.error(error)
//         alert('Error getting user')
//     }
// }

const createRequest=async()=>{
    if(!newRequest.value.name||!newRequest.value.phone||!newRequest.value.email||!newRequest.value.message)return
    
    creating.value=true
    try{
        const response=await axios.post('http://localhost:5178/api/requests/add',newRequest.value,
            {headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}}
        )
        showCreateModal.value=false
        await getRequests()
    }catch(error){
        console.error(error)
        alert('Error create a request')
    }finally{creating.value=false}
}

const updateStatus=async(id:number,status:string)=>{
    try{
        const response=await axios.put('http://localhost:5178/requests/update',{id,status},{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        if(!response)return
        getRequests()
    }catch(error){
        console.error(error)
    }
}

const deleteRequest=async(id:number)=>{
    try{
        const response=await axios.delete(`http://localhost:5178/requests/delete/${id}`,{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        if(!response)return
        getRequests()
    }catch(error){
        console.error(error)
    }
}

onMounted(()=>{
    getRequests()
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
:root{
    font-family:'Manrope',sans-serif;
    color:#202b35;
    background:#f5f6f7;
    font-synthesis:none;
    text-rendering:optimizeLegibility;
    --dark:#17232e;
    --dark-hover:#263440;
    --orange:#c7451a;
    --text:#202b35;
    --muted:#929ba3;
    --border:#e9ebed;
    --white:#ffffff;
}
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}
body{
    min-width:320px;
    min-height:100vh;
}
button,input,select{
    font:inherit;
}
button{
    cursor:pointer;
}
.actions-cell{
    display:flex;
    align-items:center;
    gap:8px;
}
.status-select{
    height:32px;
    padding:0 28px 0 10px;
    border:1px solid var(--border);
    border-radius:6px;
    background:#fff;
    color:var(--text);
    font-size:13px;
    font-weight:700;
    outline:none;
    cursor:pointer;
    appearance:none;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%2388939b' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    background-repeat:no-repeat;
    background-position:right 10px center;
    transition:border-color .2s;
}
.status-select:hover,
.status-select:focus{
    border-color:var(--orange);
}
.status-select.status-new{
    background-color:#fff0e8;
    color:#7b0f09;
    border-color:#ffd8c4;
}
.status-select.status-work{
    background-color:#edf5ff;
    color:#4387c0;
    border-color:#cfe2f7;
}
.status-select.status-estimate{
    background-color:#edf8f1;
    color:#39966b;
    border-color:#c9ebd7;
}
.status-select.status-contract{
    background-color:#f0edff;
    color:#7862b7;
    border-color:#d9d1f5;
}
.status-select.status-archived{
    background-color:#f1f2f3;
    color:#7b858c;
    border-color:#dfe2e4;
}
.action-delete{
    width:32px;
    height:32px;
    display:grid;
    place-items:center;
    border:1px solid var(--border);
    border-radius:6px;
    background:#fff;
    color:#98a1a8;
    font-size:14px;
    line-height:1;
    cursor:pointer;
    transition:color .2s,border-color .2s,background .2s;
}
.action-delete:hover{
    color:#741f12;
    border-color:#f3c4bc;
    background:#fff5f3;
}
.action-view{
    height:32px;
    padding:0 12px;
    border:1px solid var(--border);
    border-radius:6px;
    background:#fff;
    color:#4d5962;
    font-size:13px;
    font-weight:700;
    cursor:pointer;
    transition:border-color .2s,color .2s;
}
.action-view:hover{
    border-color:var(--orange);
    color:var(--orange);
}
@media (max-width:480px){
    .actions-cell{
        gap:6px;
    }
    .status-select{
        height:30px;
        font-size:12px;
        padding:0 24px 0 8px;
    }
    .action-delete,
    .action-view{
        height:30px;
    }
}
.modal-overlay{
    position:fixed;
    inset:0;
    background:rgba(15,18,18,.6);
    backdrop-filter:blur(4px);
    display:flex;
    align-items:center;
    justify-content:center;
    z-index:9999;
    padding:20px;
}
.modal-card{
    width:100%;
    max-width:520px;
    background:white;
    border:1px solid var(--border);
    border-radius:12px;
    box-shadow:0 20px 50px rgba(0,0,0,.2);
    overflow:hidden;
}
.modal-header{
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    padding:22px 24px 18px;
    border-bottom:1px solid var(--border);
}
.modal-header h3{
    font-size:20px;
    font-weight:800;
}
.modal-header p{
    margin-top:4px;
    color:var(--muted);
    font-size:14px;
}
.modal-close{
    border:none;
    background:transparent;
    color:#8a969d;
    font-size:20px;
    cursor:pointer;
    line-height:1;
}
.modal-close:hover{
    color:var(--text);
}
.modal-form{
    padding:22px 24px 24px;
    display:flex;
    flex-direction:column;
    gap:16px;
}
.modal-form label{
    display:flex;
    flex-direction:column;
    gap:7px;
    font-size:14px;
    font-weight:700;
    color:#36434c;
}
.modal-form input,
.modal-form textarea{
    width:100%;
    padding:12px 14px;
    border:1px solid var(--border);
    border-radius:7px;
    font-family:inherit;
    font-size:15px;
    color:var(--text);
    outline:none;
    transition:border-color .2s;
}
.modal-form input:focus,
.modal-form textarea:focus{
    border-color:var(--orange);
}
.modal-form textarea{
    resize:vertical;
    min-height:90px;
}
.form-row{
    display:grid;
    grid-template-columns:1fr 1fr;
    gap:14px;
}
.modal-actions{
    display:flex;
    gap:12px;
    margin-top:6px;
}
.btn-cancel{
    flex:1;
    padding:12px;
    border:1px solid var(--border);
    border-radius:7px;
    background:white;
    color:var(--text);
    font-size:15px;
    font-weight:700;
    cursor:pointer;
}
.btn-cancel:hover{
    background:#f5f6f7;
}
.btn-primary{
    flex:1;
    padding:12px;
    border:none;
    border-radius:7px;
    background:var(--orange);
    color:white;
    font-size:15px;
    font-weight:800;
    cursor:pointer;
}
.btn-primary:disabled{
    opacity:.6;
    cursor:wait;
}
.modal-enter-active,
.modal-leave-active{
    transition:opacity .15s ease;
}
.modal-enter-from,
.modal-leave-to{
    opacity:0;
}
.modal-enter-active .modal-card,
.modal-leave-active .modal-card{
    transition:transform .15s ease;
}
.modal-enter-from .modal-card,
.modal-leave-to .modal-card{
    transform:translateY(16px) scale(.97);
}
@media (max-width:600px){
    .form-row{
        grid-template-columns:1fr;
    }
    .modal-header{
        padding:18px 18px 14px;
    }
    .modal-form{
        padding:18px;
    }
}
.app-shell{
    min-height:100vh;
    display:flex;
    background:#f5f6f7;
}
.sidebar{
    width:260px;
    min-width:260px;
    height:100vh;
    position:sticky;
    top:0;
    display:flex;
    flex-direction:column;
    padding:21px 14px 12px;
    background:var(--dark);
    color:#e9edf0;
}
.sidebar-brand{
    display:flex;
    align-items:center;
    gap:10px;
    padding:0 7px 25px;
}
.brand-symbol{
    width:31px;
    height:31px;
    display:grid;
    place-items:center;
    border-radius:6px;
    background:var(--orange);
    color:white;
    font-size:19px;
}
.brand-name{
    font-size:19px;
    font-weight:800;
}
.company-switch{
    display:flex;
    align-items:center;
    gap:9px;
    padding:11px 9px;
    margin-bottom:27px;
    border:1px solid #35414c;
    border-radius:7px;
    background:#202e39;
}
.company-avatar{
    width:31px;
    height:31px;
    display:grid;
    place-items:center;
    border-radius:5px;
    background:#35444e;
    color:white;
    font-size:16px;
    font-weight:800;
}
.company-info,.user-info{
    flex:1;
    min-width:0;
    display:flex;
    flex-direction:column;
    gap:3px;
}
.company-info strong,.user-info strong{
    font-size:15px;
    font-weight:700;
}
.company-info span,.user-info span{
    color:#91a0aa;
    font-size:13px;
}
.switch-arrow{
    color:#91a0aa;
    font-size:17px;
}
.sidebar-label{
    padding:0 9px;
    margin-bottom:9px;
    color:#7e8e99;
    font-size:13px;
    font-weight:800;
    letter-spacing:.8px;
}
.group-label{
    margin-top:24px;
}
.sidebar-navigation{
    flex:1;
    overflow-y:auto;
}
.nav-item{
    width:100%;
    min-height:43px;
    display:flex;
    align-items:center;
    gap:11px;
    padding:0 10px;
    margin-bottom:3px;
    border:none;
    border-radius:6px;
    background:transparent;
    color:#bdc7ce;
    text-align:left;
    font-size:16px;
    font-weight:600;
    transition:.2s;
}
.nav-item:hover{
    background:var(--dark-hover);
    color:white;
}
.nav-item.active{
    background:#34414c;
    color:white;
}
.nav-item.active .nav-icon{
    color:var(--orange);
}
.nav-icon{
    width:19px;
    color:#93a2ac;
    text-align:center;
    font-size:20px;
}
.nav-count{
    margin-left:auto;
    padding:2px 7px;
    background:#3a4853;
    color:white;
    border-radius:10px;
    font-size:13px;
}
.sidebar-bottom{
    padding-top:12px;
    border-top:1px solid #35414b;
}
.bottom-nav{
    min-height:39px;
    font-size:15px;
}
.sidebar-user{
    display:flex;
    align-items:center;
    gap:9px;
    padding:14px 5px 5px;
    margin-top:9px;
    border-top:1px solid #35414b;
}
.user-avatar,.profile-mini{
    width:33px;
    height:33px;
    display:grid;
    place-items:center;
    border-radius:50%;
    background:#354650;
    color:white;
    font-size:14px;
    font-weight:800;
}
.user-more{
    color:#9daab3;
    letter-spacing:2px;
}
.main-content{
    flex:1;
    min-width:0;
}
.topbar{
    height:69px;
    padding:0 30px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    background:white;
    border-bottom:1px solid var(--border);
    position:relative;
    z-index:5;
}
.breadcrumbs{
    display:flex;
    align-items:center;
    gap:10px;
    color:#98a1a8;
    font-size:15px;
}
.breadcrumbs strong{
    color:#35404a;
    font-weight:700;
}
.breadcrumb-divider{
    color:#c6cbd0;
}
.topbar-actions{
    position:relative;
    display:flex;
    align-items:center;
    gap:12px;
}
.btn-primary{
    min-height:39px;
    padding:0 15px;
    display:inline-flex;
    align-items:center;
    gap:7px;
    justify-content:center;
    border:none;
    border-radius:6px;
    background:var(--orange);
    color:white;
    font-size:15px;
    font-weight:800;
    transition:.2s;
}
.btn-primary:hover{
    background:#e9501f;
    transform:translateY(-1px);
}
.icon-button{
    width:38px;
    height:38px;
    position:relative;
    border:1px solid var(--border);
    border-radius:6px;
    background:white;
    color:#64717b;
    font-size:16px;
}
.notification-dot{
    width:7px;
    height:7px;
    position:absolute;
    top:8px;
    right:8px;
    background:var(--orange);
    border-radius:50%;
}
.notification-popover{
    width:290px;
    position:absolute;
    right:145px;
    top:47px;
    padding:18px;
    background:white;
    border:1px solid var(--border);
    border-radius:9px;
    box-shadow:0 8px 30px #17232e18;
    z-index:10;
}
.notification-popover strong{
    font-size:17px;
}
.notification-popover p{
    margin-top:9px;
    color:var(--muted);
    font-size:15px;
    line-height:1.6;
}
.profile-button{
    display:flex;
    align-items:center;
    gap:8px;
    padding:6px 9px;
    border:1px solid var(--border);
    border-radius:6px;
    background:white;
    font-size:14px;
    font-weight:700;
    color:#49545d;
}
.profile-mini{
    width:25px;
    height:25px;
    font-size:12px;
    background:#e8edf0;
    color:#38444d;
}
.page-content{
    max-width:1700px;
    margin:0 auto;
    padding:27px 30px 45px;
}
.page-heading{
    display:flex;
    align-items:center;
    justify-content:space-between;
    margin-bottom:21px;
}
.page-heading h1,.placeholder-page h1{
    font-size:27px;
    line-height:1.25;
    font-weight:800;
    letter-spacing:-.8px;
}
.page-heading p{
    margin-top:5px;
    color:var(--muted);
    font-size:15px;
}
.date-filter{
    height:38px;
    padding:0 14px;
    display:flex;
    align-items:center;
    gap:12px;
    border:1px solid var(--border);
    border-radius:6px;
    background:white;
    color:#4d5962;
    font-size:14px;
    font-weight:700;
}
.stats-grid{
    display:grid;
    grid-template-columns:repeat(4,minmax(0,1fr));
    gap:13px;
    margin-bottom:17px;
}
.stat-card{
    min-width:0;
    padding:17px 17px 15px;
    background:white;
    border:1px solid var(--border);
    border-radius:8px;
    transition:.2s;
}
.stat-card:hover{
    box-shadow:0 6px 20px #17232e08;
    transform:translateY(-2px);
}
.stat-header{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:8px;
    color:#6f7b84;
    font-size:15px;
    font-weight:700;
}
.stat-icon{
    color:#9aa4aa;
    font-size:20px;
}
.stat-value{
    margin:10px 0 7px;
    font-size:29px;
    font-weight:800;
    letter-spacing:-.7px;
}
.stat-footer{
    display:flex;
    align-items:center;
    flex-wrap:wrap;
    gap:6px;
    color:#a0a8ae;
    font-size:13px;
}
.stat-change{
    font-weight:800;
}
.stat-change.orange,.stat-change.green{
    color:#269d72;
}
.stat-change.blue{
    color:#4a91c4;
}
.stat-change.purple{
    color:#8c75c3;
}
.analytics-grid{
    display:grid;
    grid-template-columns:minmax(0,1.7fr) minmax(260px,.9fr);
    gap:14px;
    margin-bottom:17px;
}
.panel{
    background:white;
    border:1px solid var(--border);
    border-radius:8px;
}
.chart-panel,.funnel-panel{
    min-width:0;
    padding:17px 18px;
}
.panel-header{
    display:flex;
    justify-content:space-between;
    align-items:center;
}
.panel-header h2,.requests-heading h2{
    font-size:18px;
    font-weight:800;
}
.panel-header p,.requests-heading p{
    margin-top:4px;
    color:#a0a8ae;
    font-size:14px;
}
.small-select{
    padding:7px 10px;
    border:1px solid var(--border);
    border-radius:5px;
    background:white;
    color:#66737b;
    font-size:13px;
}
.chart-legend{
    display:flex;
    align-items:center;
    margin-top:16px;
    margin-bottom:9px;
    color:#7e8991;
    font-size:13px;
}
.chart-legend i{
    display:inline-block;
    width:8px;
    height:8px;
    margin-right:6px;
    border-radius:50%;
    background:var(--orange);
}
.chart-container{
    height:165px;
    display:flex;
    gap:10px;
}
.chart-y-labels{
    width:29px;
    display:flex;
    flex-direction:column;
    justify-content:space-between;
    padding:0;
    color:#a0a8ae;
    font-size:13px;
}
.line-chart{
    width:100%;
    height:100%;
    overflow:visible;
}
.chart-grid-lines line{
    stroke:#edf0f1;
    stroke-width:1;
    stroke-dasharray:4 4;
    vector-effect:non-scaling-stroke;
}
.chart-x-labels{
    display:flex;
    justify-content:space-between;
    margin:7px 0 0 38px;
    color:#a0a8ae;
    font-size:13px;
}
.funnel-total{
    padding:5px 9px;
    border-radius:5px;
    background:#fff1eb;
    color:var(--orange);
    font-size:15px;
    font-weight:800;
}
.funnel-item{
    margin-top:17px;
}
.funnel-label{
    display:flex;
    justify-content:space-between;
    margin-bottom:7px;
    color:#68757d;
    font-size:14px;
}
.funnel-label strong{
    color:#35424a;
    font-size:15px;
}
.funnel-track{
    height:7px;
    overflow:hidden;
    border-radius:10px;
    background:#f0f1f2;
}
.funnel-progress{
    height:100%;
    border-radius:inherit;
    background:var(--orange);
}
.funnel-item:nth-of-type(3) .funnel-progress{
    background:#f18a5e;
}
.funnel-item:nth-of-type(4) .funnel-progress{
    background:#f5ad87;
}
.funnel-item:nth-of-type(5) .funnel-progress{
    background:#f8c7ae;
}
.funnel-bottom{
    display:flex;
    justify-content:space-between;
    margin-top:20px;
    padding-top:14px;
    border-top:1px solid var(--border);
    color:#7d878e;
    font-size:14px;
}
.funnel-bottom strong{
    color:#259d70;
    font-size:17px;
}
.attention-section{
    margin-bottom:17px;
}
.section-title-row{
    display:flex;
    align-items:center;
    gap:10px;
    margin-bottom:11px;
}
.section-title-row h2{
    font-size:18px;
    font-weight:800;
}
.section-counter{
    color:#bd704e;
    font-size:14px;
}
.attention-grid{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:11px;
}
.attention-card{
    min-width:0;
    display:flex;
    align-items:center;
    gap:10px;
    padding:12px;
    border:1px solid var(--border);
    border-radius:7px;
    background:white;
}
.attention-icon{
    width:36px;
    height:36px;
    min-width:36px;
    display:grid;
    place-items:center;
    border-radius:7px;
    font-size:19px;
}
.attention-icon.orange{
    background:#fff1e9;
    color:#e97843;
}
.attention-icon.red{
    background:#fff0ef;
    color:#e16e65;
}
.attention-icon.yellow{
    background:#fff8e9;
    color:#c79a39;
}
.attention-info{
    min-width:0;
    flex:1;
    display:flex;
    flex-direction:column;
    gap:4px;
}
.attention-info strong{
    overflow:hidden;
    color:#39454d;
    font-size:14px;
    text-overflow:ellipsis;
    white-space:nowrap;
}
.attention-info span{
    overflow:hidden;
    color:#a0a8ae;
    font-size:13px;
    text-overflow:ellipsis;
    white-space:nowrap;
}
.attention-count{
    color:#dc7047;
    font-size:17px;
}
.attention-arrow{
    color:#a4adb2;
}
.requests-panel{
    overflow:hidden;
}
.requests-heading{
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:17px 18px 13px;
}
.all-requests{
    border:none;
    background:transparent;
    color:var(--orange);
    font-size:14px;
    font-weight:800;
}
.table-toolbar{
    display:flex;
    align-items:center;
    gap:9px;
    padding:0 18px 13px;
}
.table-search{
    flex:1;
    min-width:100px;
    height:37px;
    padding:0 12px;
    outline:none;
    border:1px solid var(--border);
    border-radius:5px;
    color:var(--text);
    font-size:14px;
}
.table-search:focus{
    border-color:var(--orange);
}
.table-filter{
    height:37px;
    padding:0 10px;
    outline:none;
    border:1px solid var(--border);
    border-radius:5px;
    background:white;
    color:#68747c;
    font-size:14px;
}
.table-scroll{
    overflow-x:auto;
}
.requests-table{
    width:100%;
    border-collapse:collapse;
    white-space:nowrap;
    text-align:left;
}
.requests-table th{
    padding:11px 13px;
    background:#f8f9fa;
    color:#88939b;
    font-size:13px;
    font-weight:700;
}
.requests-table td{
    padding:13px;
    border-top:1px solid #f0f1f2;
    color:#77828a;
    font-size:14px;
}
.requests-table tbody tr{
    cursor:pointer;
    transition:background .15s;
}
.requests-table tbody tr:hover{
    background:#fff8f4;
}
.requests-table .request-id{
    color:#77858e;
    font-weight:700;
}
.requests-table .client-name{
    color:#34414a;
    font-weight:700;
}
.status-badge{
    display:inline-flex;
    align-items:center;
    padding:5px 9px;
    border-radius:4px;
    font-size:13px;
    font-weight:700;
}
.status-new{
    background:#fff0e8;
    color:#d86a3b;
}
.status-work{
    background:#edf5ff;
    color:#4387c0;
}
.status-estimate{
    background:#edf8f1;
    color:#39966b;
}
.status-contract{
    background:#f0edff;
    color:#7862b7;
}
.next-step{
    color:#d66b43!important;
    font-weight:600;
}
.empty-state{
    padding:30px!important;
    text-align:center;
    color:var(--muted)!important;
}
.placeholder-page{
    padding:45px 0;
}
.placeholder-icon{
    width:59px;
    height:59px;
    display:grid;
    place-items:center;
    margin-bottom:20px;
    background:#fff0e9;
    color:var(--orange);
    border-radius:12px;
    font-size:30px;
}
.placeholder-page p{
    margin-top:7px;
    color:var(--muted);
    font-size:16px;
}
.placeholder-card{
    max-width:550px;
    display:flex;
    flex-direction:column;
    align-items:flex-start;
    gap:12px;
    margin-top:25px;
    padding:25px;
    background:white;
    border:1px solid var(--border);
    border-radius:9px;
}
.placeholder-card strong{
    font-size:19px;
}
.placeholder-card span{
    color:var(--muted);
    font-size:15px;
}
@media (min-width:1500px){
    .sidebar{
        width:280px;
        min-width:280px;
        padding-left:17px;
        padding-right:17px;
    }
    .page-content{
        padding:32px 38px 50px;
    }
    .topbar{
        padding:0 38px;
    }
    .stat-card{
        padding:20px;
    }
    .chart-container{
        height:190px;
    }
}
@media (max-width:1100px){
    .sidebar{
        width:225px;
        min-width:225px;
    }
    .page-content{
        padding:23px 20px;
    }
    .topbar{
        padding:0 20px;
    }
    .stats-grid{
        grid-template-columns:repeat(2,1fr);
    }
    .analytics-grid{
        grid-template-columns:1fr;
    }
    .funnel-panel{
        display:grid;
        grid-template-columns:repeat(2,1fr);
        gap:12px;
    }
    .funnel-panel .panel-header,.funnel-bottom{
        grid-column:1 / -1;
    }
}
@media (max-width:760px){
    .sidebar{
        width:65px;
        min-width:65px;
        padding:15px 7px;
    }
    .sidebar-brand{
        justify-content:center;
        padding:0 0 23px;
    }
    .brand-name,.company-info,.switch-arrow,.sidebar-label,.nav-item:not(.active) > span:not(.nav-icon),.nav-item.active > span:not(.nav-icon),.user-info,.user-more,.company-switch{
        display:none;
    }
    .nav-item{
        justify-content:center;
        padding:0;
    }
    .nav-icon{
        font-size:23px;
    }
    .sidebar-user{
        justify-content:center;
    }
    .topbar{
        padding:0 13px;
    }
    .page-content{
        padding:20px 13px;
    }
    .profile-button{
        font-size:0;
    }
    .profile-button > span:last-child{
        display:none;
    }
    .attention-grid{
        grid-template-columns:1fr;
    }
    .attention-card{
        min-height:59px;
    }
}
@media (max-width:480px){
    .stats-grid{
        gap:8px;
    }
    .stat-card{
        padding:12px;
    }
    .stat-value{
        font-size:25px;
    }
    .stat-header{
        font-size:13px;
    }
    .stat-footer{
        font-size:12px;
    }
    .page-heading h1{
        font-size:24px;
    }
    .date-filter{
        font-size:13px;
        padding:0 8px;
    }
    .chart-panel,.funnel-panel{
        padding:13px;
    }
    .table-toolbar{
        flex-direction:column;
        align-items:stretch;
    }
    .table-search,.table-filter{
        width:100%;
    }
    .funnel-panel{
        display:block;
    }
    .topbar-actions{
        gap:5px;
    }
    .btn-primary{
        padding:0 9px;
        font-size:13px;
    }
}
</style>