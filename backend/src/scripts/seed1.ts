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

const main=async()=>{
    await newAdmin()
    await newRequests()
}
main()