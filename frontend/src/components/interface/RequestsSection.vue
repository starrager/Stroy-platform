<template>
    <div>
        <div class="page-heading">
            <div>
                <h1>Заявки</h1>
                <p>Управление обращениями и клиентами</p>
            </div>
        </div>

        <section class="panel requests-panel">
            <div class="requests-heading">
                <div>
                    <h2>Все заявки</h2>
                    <p>Всего: {{ filteredRequests.length }}</p>
                </div>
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
                            <th>Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="request in filteredRequests" :key="request.id">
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
                            <td>
                                <div class="actions-cell">
                                    <select
                                        v-model="request.status"
                                        class="status-select"
                                        :class="{
                                            'status-new': request.status === 'new',
                                            'status-work': request.status === 'in_progress',
                                            'status-estimate': request.status === 'done',
                                            'status-contract': request.status === 'contract',
                                            'status-archived': request.status === 'archived'
                                        }"
                                        @change="updateStatus(request.id, request.status)"
                                    >
                                        <option value="new">Новая</option>
                                        <option value="in_progress">В работе</option>
                                        <option value="done">Выполнена</option>
                                        <option value="archived">Архив</option>
                                    </select>

                                    <button class="action-delete" title="Удалить заявку" @click="deleteRequest(request.id)">
                                        ✕
                                    </button>
                                </div>
                            </td>
                        </tr>
                        <tr v-if="filteredRequests.length === 0">
                            <td colspan="8" class="empty-state">Заявки не найдены</td>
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

type RequestItem={id:number;name:string;message:string;status:string;phone:string;createdAt:string;email:string}

const search=ref<string>('')
const statusFilter=ref<string>('Все заявки')
const requests=ref<RequestItem[]>([])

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

const updateStatus=async(id:number,status:string)=>{
    try{
        await axios.put('http://localhost:5178/requests/update',{id,status},{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        await getRequests()
    }catch(error){
        console.error(error)
    }
}

const deleteRequest=async(id:number)=>{
    try{
        await axios.delete(`http://localhost:5178/requests/delete/${id}`,{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        await getRequests()
    }catch(error){
        console.error(error)
    }
}

onMounted(()=>{
    getRequests()
    window.addEventListener('requests:refresh',getRequests)
})
</script>

<style scoped src="@/assets/styles/requests.css"></style>