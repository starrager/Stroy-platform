//скрипт для создания админов (B)
import {PrismaClient} from '@prisma/client'
import bcrypt from 'bcrypt'
import dotenv from 'dotenv'
dotenv.config()

const prisma=new PrismaClient()

const newAdmin=async()=>{
    try{
        if(await prisma.company.findFirst({where:{name:'Test company-2'}})||await prisma.user.findFirst({where:{email:'test321@gmail.com'}})){
            console.log('Error a company or an admin already exists')
            return
        }
        
        const company=await prisma.company.create({data:{
            name:'Test company-2',
            slug:'test-company-2'
        }})

        const owner=await prisma.user.create({data:{
            companyId:company.id,
            email:'test321@gmail.com',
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
        const company=await prisma.company.findFirst({where:{name:'Test company-2'}})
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
                name:'Пётр',
                phone:'+79878',
                email:`client${i}456@gmail.com`,
                message:'Стройка'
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