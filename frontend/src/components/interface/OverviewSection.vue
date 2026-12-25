<template>
    <div>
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
                        <p>Всего за период: {{ requests.length }}</p>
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
                    <span class="funnel-total">{{ requests.length }}</span>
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
                    <strong>{{ conversion }}%</strong>
                </div>
            </article>
        </section>

        <section class="attention-section">
            <span class="section-counter">{{ attention.reduce((s,i)=>s+i.count,0) }} событий</span>
            <div class="section-title-row">
                <h2>Требует внимания</h2>
                <span class="section-counter">12 событий</span>
            </div>

            <div class="attention-grid">
                <article v-for="item in attention" :key="item.title" class="attention-card">
                    <div :class="['attention-icon', item.color]">{{ item.icon }}</div>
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
                <input v-model="search" class="table-search" placeholder="⌕  Поиск по клиенту, объекту или номеру..." />
                <select v-model="statusFilter" class="table-filter">
                    <option>Все заявки</option>
                    <option value="new">Новая</option>
                    <option value="in_progress">В работе</option>
                    <option value="done">Выполнена</option>
                    <option value="archived">Архив</option>
                </select>
            </div>

            <div class="table-scroll">
                <table class="requests-table">
                    <thead>
                        <tr>
                            <th>Номер</th>
                            <th>Клиент</th>
                            <th>Сообщение</th>
                            <th>Статус</th>
                            <th>Телефон</th>
                            <th>Создана</th>
                            <th>Почта</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="request in filteredRequests.slice(0,5)" :key="request.id">
                            <td class="request-id">{{ request.id }}</td>
                            <td class="client-name">{{ request.name }}</td>
                            <td>{{ request.message }}</td>
                            <td>
                                <span
                                    class="status-badge"
                                    :class="{
                                        'status-new': request.status === 'new',
                                        'status-work': request.status === 'in_progress',
                                        'status-estimate': request.status === 'done',
                                        'status-contract': request.status === 'contract',
                                        'status-archived': request.status === 'archived'
                                    }"
                                >
                                    {{ statusLabel(request.status) }}
                                </span>
                            </td>
                            <td>{{ request.phone }}</td>
                            <td>{{ formatDate(request.createdAt) }}</td>
                            <td class="next-step">{{ request.email }}</td>
                        </tr>
                        <tr v-if="filteredRequests.length === 0">
                            <td colspan="7" class="empty-state">Заявки не найдены</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import {ref,computed,onMounted} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import axios from 'axios'

type Stat={label:string;value:string;change:string;note:string;icon:string;color:string}
type Stage={name:string;count:number;width:number}
type AttentionItem={icon:string;title:string;description:string;count:number;color:string}
type RequestItem={id:number;name:string;message:string;status:string;phone:string;createdAt:string;email:string;assignedToId?:number|null}

const route=useRoute()
const router=useRouter()

const activeSection=ref<string>('Обзор')
const period=ref<string>('1–19 дек. 2026')
const search=ref<string>('')
const statusFilter=ref<string>('Все заявки')
const requests=ref<RequestItem[]>([])

const pageDescriptions:Record<string,string>={
    'Обзор':'Основные показатели и состояние бизнеса'
}

const stats=computed<Stat[]>(()=>{
    const total=requests.value.length
    const done=requests.value.filter(r=>r.status==='done').length
    const active=requests.value.filter(r=>r.status==='in_progress').length
    const archived=requests.value.filter(r=>r.status==='archived').length
    const conversion=total?Math.round((done/total)*100):0

    return [
        {
            label:'Всего заявок',
            value:String(total),
            change:'',
            note:'за всё время',
            icon:'▤',
            color:'orange'
        },
        {
            label:'В работе',
            value:String(active),
            change:'',
            note:'активные заявки',
            icon:'↗',
            color:'green'
        },
        {
            label:'Выполнено',
            value:String(done),
            change:'',
            note:`${conversion}% от всех`,
            icon:'▧',
            color:'blue'
        },
        {
            label:'В архиве',
            value:String(archived),
            change:'',
            note:'закрытые',
            icon:'⚙',
            color:'purple'
        }
    ]
})

const stages=computed<Stage[]>(()=>{
    const total=requests.value.length
    const byStatus=(s:string)=>requests.value.filter(r=>r.status===s).length
    const newCount=byStatus('new')
    const inProgress=byStatus('in_progress')
    const done=byStatus('done')
    const archived=byStatus('archived')
    const max=Math.max(total,1)

    return [
        {name:'Новые',count:newCount,width:Math.round((newCount/max)*100)},
        {name:'В работе',count:inProgress,width:Math.round((inProgress/max)*100)},
        {name:'Выполнено',count:done,width:Math.round((done/max)*100)},
        {name:'Архив',count:archived,width:Math.round((archived/max)*100)}
    ]
})

const attention=computed<AttentionItem[]>(()=>{
    const unassigned=requests.value.filter(r=>!r.assignedToId).length
    return [
        {
            icon:'♙',
            title:'Без ответственного',
            description:'Требуют назначения менеджера',
            count:unassigned,
            color:'orange'
        }
    ]
})

const conversion=computed<number>(()=>{
    const total=requests.value.length
    const done=requests.value.filter(r=>r.status==='done').length
    return total?Math.round((done/total)*100):0
})

const filteredRequests=computed<RequestItem[]>(()=>{
    return requests.value.filter((request:RequestItem)=>{
        const matchesSearch=[request.id,request.name,request.message,request.phone]
            .join(' ').toLowerCase().includes(search.value.toLowerCase())
        const matchesStatus=statusFilter.value==='Все заявки'||request.status===statusFilter.value
        return matchesSearch&&matchesStatus
    })
})

const statusLabel=(status:string):string=>{
    const map:Record<string,string>={
        new:'Новая',
        in_progress:'В работе',
        done:'Выполнена',
        contract:'Договор',
        archived:'Архив'
    }
    return map[status]??status
}

const formatDate=(iso:string)=>new Date(iso).toLocaleString('ru-RU',{
    day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'
})

function navigate(name:string):void{
    router.replace({query:{...route.query,section:name}})
}

const getRequests=async()=>{
    try{
        const response=await axios.get('http://localhost:5178/requests',{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        requests.value=response.data
    }catch(error){
        console.error(error)
    }
}

onMounted(()=>{
    getRequests()
    window.addEventListener('requests:refresh',getRequests)
})
</script>

<style scoped src="@/assets/styles/overview.css"></style>