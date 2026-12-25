<template>
    <div>
        <div class="page-heading">
            <div>
                <h1>Техника</h1>
                <p>Управление парком строительной техники</p>
            </div>
        </div>

        <section class="panel equipment-panel">
            <div class="equipment-heading">
                <div>
                    <h2>Парк техники</h2>
                    <p>Всего: {{ filteredEquipment.length }}</p>
                </div>
            </div>

            <div class="table-toolbar">
                <input
                    v-model="search"
                    class="table-search"
                    placeholder="⌕  Поиск по названию, типу или локации..."
                />

                <select v-model="statusFilter" class="table-filter">
                    <option>Все статусы</option>
                    <option value="available">Свободна</option>
                    <option value="rented">В аренде</option>
                    <option value="maintenance">На ТО</option>
                </select>
            </div>

            <div class="table-scroll">
                <table class="equipment-table">
                    <thead>
                        <tr>
                            <th>Номер</th>
                            <th>Название</th>
                            <th>Тип</th>
                            <th>Цена / день</th>
                            <th>Статус</th>
                            <th>Локация</th>
                            <th>Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in filteredEquipment" :key="item.id">
                            <td class="equipment-id">{{ item.id }}</td>
                            <td class="equipment-name">{{ item.name }}</td>
                            <td>{{ item.type || '—' }}</td>
                            <td>{{ item.pricePerDay ? `${item.pricePerDay} ₽` : '—' }}</td>
                            <td>
                                <span
                                    class="status-badge"
                                    :class="{
                                        'status-estimate': item.status === 'available',
                                        'status-work': item.status === 'rented',
                                        'status-archived': item.status === 'maintenance'
                                    }"
                                >
                                    {{ statusLabel(item.status) }}
                                </span>
                            </td>
                            <td>{{ item.location || '—' }}</td>
                            <td>
                                <div class="actions-cell">
                                    <select
                                        v-model="item.status"
                                        class="status-select"
                                        :class="{
                                            'status-estimate': item.status === 'available',
                                            'status-work': item.status === 'rented',
                                            'status-archived': item.status === 'maintenance'
                                        }"
                                        @change="updateStatus(item.id, item.status)"
                                    >
                                        <option value="available">Свободна</option>
                                        <option value="rented">В аренде</option>
                                        <option value="maintenance">На ТО</option>
                                    </select>

                                    <button class="action-delete" title="Удалить технику" @click="deleteTechnic(item.id)">
                                        ✕
                                    </button>
                                </div>
                            </td>
                        </tr>

                        <tr v-if="filteredEquipment.length === 0">
                            <td colspan="7" class="empty-state">Техника не найдена</td>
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

type EquipmentItem={
    id:number
    name:string
    type?:string|null
    pricePerDay?:number|string|null
    status:string
    location?:string|null
}

const search=ref<string>('')
const statusFilter=ref<string>('Все статусы')
const equipment=ref<EquipmentItem[]>([])

const filteredEquipment=computed<EquipmentItem[]>(()=>{
    return equipment.value.filter((item:EquipmentItem)=>{
        const matchesSearch=[item.id,item.name,item.type||'',item.location||'']
            .join(' ').toLowerCase().includes(search.value.toLowerCase())

        const matchesStatus=
            statusFilter.value==='Все статусы'||
            item.status===statusFilter.value

        return matchesSearch&&matchesStatus
    }).sort((a:EquipmentItem,b:EquipmentItem)=>a.id-b.id)
})

const statusLabel=(status:string):string=>{
    const map:Record<string,string>={
        available:'Свободна',
        rented:'В аренде',
        maintenance:'На ТО'
    }
    return map[status]??status
}

const getEquipment=async()=>{
    try{
        const response=await axios.get('http://localhost:5178/requests/equipment',{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        equipment.value=response.data
    }catch(error){
        console.error(error)
    }
}

const updateStatus=async(id:number,status:string)=>{
    try{
        await axios.put('http://localhost:5178/requests/update',{id,status,choice:4},{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        await getEquipment()
    }catch(error){
        console.error(error)
    }
}

const deleteTechnic=async(id:number)=>{
    try{
        await axios.delete(`http://localhost:5178/requests/delete/${id}?choice=4`,{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        await getEquipment()
    }catch(error){
        console.error(error)
    }
}

onMounted(()=>{
    getEquipment()
})
</script>

<style scoped src="@/assets/styles/equipment.css"></style>