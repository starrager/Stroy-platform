<template>
    <div>
        <div class="page-heading">
            <div>
                <h1>Бригады</h1>
                <p>Сотрудники и строительные бригады</p>
            </div>
        </div>

        <section class="panel teams-panel">
            <div class="teams-heading">
                <div>
                    <h2>Сотрудники</h2>
                    <p>Всего: {{ filteredUsers.length }}</p>
                </div>
            </div>

            <div class="table-toolbar">
                <input
                    v-model="search"
                    class="table-search"
                    placeholder="⌕  Поиск по имени или email..."
                />

                <select v-model="roleFilter" class="table-filter">
                    <option>Все роли</option>
                    <option value="OWNER">Владелец</option>
                    <option value="MANAGER">Менеджер</option>
                    <option value="WORKER">Работник</option>
                    <option value="VIEWER">Наблюдатель</option>
                </select>
            </div>

            <div class="table-scroll">
                <table class="teams-table">
                    <thead>
                        <tr>
                            <th>Номер</th>
                            <th>Имя</th>
                            <th>Email</th>
                            <th>Роль</th>
                            <th>Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="user in filteredUsers" :key="user.id">
                            <td class="user-id">{{ user.id }}</td>
                            <td class="user-name">{{ user.name }}</td>
                            <td>{{ user.email }}</td>
                            <td>
                                <span
                                    class="status-badge"
                                    :class="{
                                        'status-new': user.role === 'OWNER',
                                        'status-work': user.role === 'MANAGER',
                                        'status-estimate': user.role === 'WORKER',
                                        'status-archived': user.role === 'VIEWER'
                                    }"
                                >
                                    {{ roleLabel(user.role) }}
                                </span>
                            </td>
                            <td>
                                <div class="actions-cell">
                                    <select
                                        v-model="user.role"
                                        class="status-select"
                                        :class="{
                                            'status-new': user.role === 'OWNER',
                                            'status-work': user.role === 'MANAGER',
                                            'status-estimate': user.role === 'WORKER',
                                            'status-archived': user.role === 'VIEWER'
                                        }"
                                        @change="updateStatus(user.id,user.role)"
                                    >
                                        <option value="OWNER">Владелец</option>
                                        <option value="MANAGER">Менеджер</option>
                                        <option value="WORKER">Работник</option>
                                        <option value="VIEWER">Наблюдатель</option>
                                    </select>
                                    <button class="action-delete" title="Удалить сотрудника" @click="deleteWorker(user.id)">✕</button>
                                </div>
                            </td>
                        </tr>

                        <tr v-if="filteredUsers.length === 0">
                            <td colspan="5" class="empty-state">Сотрудники не найдены</td>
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

type UserItem={
    id:number
    name:string
    email:string
    role:string
}

const search=ref<string>('')
const roleFilter=ref<string>('Все роли')
const users=ref<UserItem[]>([])

const filteredUsers=computed<UserItem[]>(()=>{
    return users.value.filter((user:UserItem)=>{
        const matchesSearch=[user.id,user.name,user.email]
            .join(' ').toLowerCase().includes(search.value.toLowerCase())

        const matchesRole=
            roleFilter.value==='Все роли'||
            user.role===roleFilter.value

        return matchesSearch&&matchesRole
    }).sort((a:UserItem,b:UserItem)=>a.id-b.id)
})

const roleLabel=(role:string):string=>{
    const map:Record<string,string>={
        OWNER:'Владелец',
        MANAGER:'Менеджер',
        WORKER:'Работник',
        VIEWER:'Наблюдатель'
    }
    return map[role]??role
}

const getUsers=async()=>{
    try{
        const response=await axios.get('http://localhost:5178/requests/users',{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        users.value=response.data
    }catch(error){
        console.error(error)
    }
}

const updateStatus=async(id:number,role:string)=>{
    try{
        await axios.put('http://localhost:5178/requests/update',{id,role,choice:3},{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        getUsers()
    }catch(error){
        console.error(error)
    }
}

const deleteWorker=async(id:number)=>{
    try{
        await axios.delete(`http://localhost:5178/requests/delete/${id}?choice=3`,{
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        getUsers()
    }catch(error){
        console.error(error)
    }
}

onMounted(()=>{
    getUsers()
})
</script>

<style scoped src="@/assets/styles/teams.css"></style>