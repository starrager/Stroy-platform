//скрипт для создания админов (A)
import {PrismaClient} from '@prisma/client'
import bcrypt from 'bcrypt'
import dotenv from 'dotenv'
dotenv.config()

const prisma=new PrismaClient()

const newAdmin=async()=>{
    try{
        if(await prisma.company.findFirst({where:{name:'Test company'}})||await prisma.user.findFirst({where:{email:'test123@gmail.com'}})){
            console.log('Error a company or an admin already exists')
            return
        }
        
        const company=await prisma.company.create({data:{
            name:'Test company',
            slug:'test-company'
        }})

        const owner=await prisma.user.create({data:{
            companyId:company.id,
            email:'test123@gmail.com',
            passwordHash:await bcrypt.hash('passwordfortest',10),
            name:'OWNER'
        }})

        console.log('Success created an admin and a company')
    }catch(error){
        console.error(error)
    }
}

const newRequests=async()=>{
    try{
        const company=await prisma.company.findFirst({where:{name:'Test company'}})
        if(!company){
            console.log('Error: company does`nt exists')
            return
        }

        const existing=await prisma.request.count({where:{companyId:company.id}})
        if(existing>0){
            console.log('Requests already exists')
            return
        }
        
        for(let i=1;i<=4;i++){
            const requests=await prisma.request.create({data:{
                companyId:company.id,
                name:`request №${i}`,
                phone:'+79',
                email:`user${i}@gmail.com`,
                message:`request №${i}`
            }})
        }

        console.log('Success created 4 requests')
    }catch(error){
        console.error(error)
    }
}

const createObject=async()=>{
    try{
        const company=await prisma.company.findFirst({where:{id:1}})
        if(!company)return
        const project1=await prisma.project.create({data:{
            companyId:company.id,
            title:'Стройка',
            address:'Улица пушкина дом калатушкина',
            customer:'Влад Петров',
            startDate:new Date('2026-12-01'),
            endDate:new Date('2027-06-30')
        }})
        const project2=await prisma.project.create({data:{
            companyId:company.id,
            title:'Аренда техники',
            address:'Улица Маркова дом 4 квартира 5',
            customer:'Петя Максимов',
            startDate:new Date('2026-12-07'),
            endDate:new Date('2027-06-21')
        }})
        const project3=await prisma.project.create({data:{
            companyId:company.id,
            title:'Ремонт',
            address:'Улица Ленина дом 2',
            customer:'Михаил Карпов',
            startDate:new Date('2026-12-03'),
            endDate:new Date('2027-06-20')
        }})
    }catch(error){
        console.error(error)
    }
}

const createTechnic=async()=>{
    try{
        const company=await prisma.company.findFirst({where:{id:1}})
        if(!company)return
        const technic1=await prisma.equipment.create({data:{
            companyId:company.id,
            name:'CAT 320',
            type:'Трактор',
            location:'Казань'
        }})
        const technic2=await prisma.equipment.create({data:{
            companyId:company.id,
            name:'JCB 4CX',
            type:'Экскаватор',
            location:'Пермь'
        }})

    }catch(error){
        console.error(error)
    }
}

const createWorder=async()=>{
    try{
        const company=await prisma.company.findFirst({where:{id:1}})
        if(!company)return
        const worker1=await prisma.user.create({data:{
            companyId:company.id,
            email:'worker11@gmail.com',
            passwordHash:await bcrypt.hash('passforworker',10),
            name:'Петр',
            role:'WORKER'
        }})
        const worker2=await prisma.user.create({data:{
            companyId:company.id,
            email:'worker22@gmail.com',
            passwordHash:await bcrypt.hash('passforworker',10),
            name:'Петр',
            role:'WORKER'
        }})

    }catch(error){
        console.error(error)
    }
}

const main=async()=>{
    // await newAdmin()
    // await newRequests()
    // await createObject()
    // await createTechnic()
    //await createWorder()
}
main()