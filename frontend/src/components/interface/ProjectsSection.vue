<template>
    <div>
        <div class="page-heading">
            <div>
                <h1>Объекты</h1>
                <p>Контроль строительных объектов</p>
            </div>
        </div>

        <section class="panel projects-panel">
            <div class="projects-heading">
                <div>
                    <h2>Все объекты</h2>
                    <p>Всего: {{ filteredProjects.length }}</p>
                </div>
            </div>

            <div class="table-toolbar">
                <input
                    v-model="search"
                    class="table-search"
                    placeholder="⌕  Поиск по названию, адресу или заказчику..."
                />

                <select v-model="statusFilter" class="table-filter">
                    <option>Все объекты</option>
                    <option value="planned">Запланирован</option>
                    <option value="in_progress">В работе</option>
                    <option value="done">Завершён</option>
                    <option value="paused">Приостановлен</option>
                </select>
            </div>

            <div class="table-scroll">
                <table class="projects-table">
                    <thead>
                        <tr>
                            <th>Номер</th>
                            <th>Название</th>
                            <th>Адрес</th>
                            <th>Заказчик</th>
                            <th>Статус</th>
                            <th>Начало</th>
                            <th>Окончание</th>
                            <th>Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="project in filteredProjects" :key="project.id">
                            <td class="project-id">{{ project.id }}</td>
                            <td class="project-title">{{ project.title }}</td>
                            <td>{{ project.address }}</td>
                            <td>{{ project.customer || '—' }}</td>
                            <td>
                                <span
                                    class="status-badge"
                                    :class="{
                                        'status-new': project.status === 'planned',
                                        'status-work': project.status === 'in_progress',
                                        'status-estimate': project.status === 'done',
                                        'status-archived': project.status === 'paused'
                                    }"
                                >
                                    {{ statusLabel(project.status) }}
                                </span>
                            </td>
                            <td>{{ formatDate(project.startDate) }}</td>
                            <td>{{ formatDate(project.endDate) }}</td>
                            <td>
                                <div class="actions-cell">
                                    <select
                                        v-model="project.status"
                                        class="status-select"
                                        :class="{
                                            'status-new': project.status === 'new',
                                            'status-work': project.status === 'in_progress',
                                            'status-estimate': project.status === 'done',
                                            'status-contract': project.status === 'contract',
                                            'status-archived': project.status === 'archived'
                                        }"
                                        @change="updateStatus(project.id,project.status)"
                                    >
                                        <option value="new">Новая</option>
                                        <option value="in_progress">В работе</option>
                                        <option value="done">Выполнена</option>
                                        <option value="archived">Архив</option>
                                    </select>

                                    <button class="action-delete" title="Удалить заявку" @click="deleteProject(project.id)">
                                        ✕
                                    </button>
                                </div>
                            </td>
                        </tr>

                        <tr v-if="filteredProjects.length === 0">
                            <td colspan="8" class="empty-state">Объекты не найдены</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import {ref,computed,onMounted} from 'vue'
import axios from 'axios'

type ProjectItem={
    id:number
    title:string
    address:string
    customer?:string|null
    status:string
    startDate?:string|null
    endDate?:string|null
    responsible?:{id:number;name:string}|null
}

const search=ref<string>('')
const statusFilter=ref<string>('Все объекты')
const projects=ref<ProjectItem[]>([])

const filteredProjects=computed<ProjectItem[]>(()=>{
    return projects.value
        .filter((project:ProjectItem)=>{
            const matchesSearch=[
                project.id,
                project.title,
                project.address,
                project.customer||''
            ].join(' ').toLowerCase().includes(search.value.toLowerCase())

            const matchesStatus=
                statusFilter.value==='Все объекты'||
                project.status===statusFilter.value

            return matchesSearch&&matchesStatus
        })
        .sort((a:ProjectItem,b:ProjectItem)=>a.id-b.id)
})

const statusLabel=(status:string):string=>{
    const map:Record<string,string>={
        planned:'Запланирован',
        in_progress:'В работе',
        done:'Завершён',
        paused:'Приостановлен'
    }
    return map[status]??status
}

const formatDate=(iso?:string|null)=>{
    if(!iso)return '—'
    return new Date(iso).toLocaleDateString('ru-RU',{
        day:'2-digit',
        month:'short',
        year:'numeric'
    })
}

const getProjects=async()=>{
    try{
        const response=await axios.get('http://localhost:5178/requests/projects',{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        projects.value=response.data
    }catch(error){
        console.error(error)
    }
}

const updateStatus=async(id:number,status:string)=>{
    try{
        await axios.put('http://localhost:5178/requests/update',{id,status,choice:2},{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        getProjects()
    }catch(error){
        console.error(error)
    }
}

const deleteProject=async(id:number)=>{
    try{
        await axios.delete(`http://localhost:5178/requests/delete/${id}?choice=2`,{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        getProjects()
    }catch(error){
        console.error(error)
    }
}

onMounted(()=>{
    getProjects()
})
</script>

<style scoped src="@/assets/styles/projects.css"></style>