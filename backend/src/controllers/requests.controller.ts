import { Request,Response } from 'express'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma=new PrismaClient()

export const getRequests=async(req:Request,res:Response) =>{
    try{
        const companyId=req.user?.companyId
        const userId=req.user?.userId
        if(!companyId||!userId)return res.status(401).json({error:'Not authorization'})
        
        const requests=await prisma.request.findMany({
            where:{companyId},
            orderBy:{createdAt:'desc'}
        })

        return res.json(requests)
    }catch(error){
        console.error(error)
        return res.status(500).json({error:'Error login'})
    }
}

export const createRequest=async(req:Request,res:Response)=>{
    try{
        const {email,name,phone,message}=req.body
        const companyId=req.user?.companyId
        const role=req.user?.role
        if(role!=='OWNER'&&role!=='MANAGER')return res.status(403).json({error:'Forbidden'})
        if(!companyId)if(!companyId)return res.status(401).json({error:'Not authorization'})
        const response=await prisma.request.create({data:{
            companyId:companyId,
            name:name,
            phone:phone,
            email:email,
            message:'message'
        }})

        return res.status(201).json({message:'Success created a request'})
    }catch(error){
        console.error(error)
        return res.status(501).json({error:'Error create a request'})
    }
}

export const updateStatus=async(req:Request,res:Response)=>{
    try{
        const companyId=req.user?.companyId
        const role=req.user?.role
        if(role!=='OWNER'&&role!=='MANAGER')return res.status(403).json({error:'Forbidden'})
        if(!companyId)return res.status(401).json({error:'Not authorization'})

        const {status,role:newRole,id,choice}=req.body
        const recordId=Number(id)
        if(!Number.isInteger(recordId))return res.status(400).json({error:'Invalid id'})

        if(choice===1){
            const found=await prisma.request.findFirst({where:{id:recordId,companyId}})
            if(!found)return res.status(404).json({error:'Not found'})
            await prisma.request.update({where:{id:recordId},data:{status}})
        }else if(choice===2){
            const found=await prisma.project.findFirst({where:{id:recordId,companyId}})
            if(!found)return res.status(404).json({error:'Not found'})
            await prisma.project.update({where:{id:recordId},data:{status}})
        }else if(choice===3){
            const found=await prisma.user.findFirst({where:{id:recordId,companyId}})
            if(!found)return res.status(404).json({error:'Not found'})
            await prisma.user.update({where:{id:recordId},data:{role:newRole}})
        }else if(choice===4){
            const found=await prisma.equipment.findFirst({where:{id:recordId,companyId}})
            if(!found)return res.status(404).json({error:'Not found'})
            await prisma.equipment.update({where:{id:recordId},data:{status}})
        }else{
            return res.status(400).json({error:'Invalid choice'})
        }
        return res.json({message:'Success updated'})
    }catch(error){
        console.error(error)
        return res.status(500).json({error:'Error update status'})
    }
}

export const deleteRequest=async(req:Request,res:Response)=>{
    try{
        const companyId=req.user?.companyId
        const role=req.user?.role
        if(role!=='OWNER'&&role!=='MANAGER')return res.status(403).json({error:'Forbidden'})
        if(!companyId)return res.status(401).json({error:'Not authorization'})

        const choice=Number(req.query.choice)
        const id=Number(req.params.id)
        if(!Number.isInteger(id))return res.status(400).json({error:'Invalid id'})

        if(choice===1){
            const found=await prisma.request.findFirst({where:{id,companyId}})
            if(!found)return res.status(404).json({error:'Not found'})
            await prisma.request.delete({where:{id}})
        }else if(choice===2){
            const found=await prisma.project.findFirst({where:{id,companyId}})
            if(!found)return res.status(404).json({error:'Not found'})
            await prisma.project.delete({where:{id}})
        }else if(choice===3){
            const found=await prisma.user.findFirst({where:{id,companyId}})
            if(!found)return res.status(404).json({error:'Not found'})
            await prisma.user.delete({where:{id}})
        }else if(choice===4){
            const found=await prisma.equipment.findFirst({where:{id,companyId}})
            if(!found)return res.status(404).json({error:'Not found'})
            await prisma.equipment.delete({where:{id}})
        }else{
            return res.status(400).json({error:'Invalid choice'})
        }

        return res.json({message:'Success deleted'})
    }catch(error){
        console.error(error)
        return res.status(500).json({error:'Error delete'})
    }
}

export const getProjects=async(req:Request,res:Response)=>{
    try{
        const companyId=req.user?.companyId
        if(!companyId)return res.status(401).json({error:'Not authorization'})
        const projects=await prisma.project.findMany({where:{companyId}})
        return res.json(projects)
    }catch(error){
        console.error(error)
        return res.status(501).json({error:'Error get projects'})
    }
}

export const getTechnic=async(req:Request,res:Response)=>{
    try{
        const companyId=req.user?.companyId
        if(!companyId)return res.status(401).json({error:'Not authorization'})
        const technic=await prisma.equipment.findMany({where:{companyId}})
        return res.json(technic)
    }catch(error){
        console.error(error)
        return res.status(501).json({error:'Error get projects'})
    }
}

export const getWorkers=async(req:Request,res:Response)=>{
    try{
        const companyId=req.user?.companyId
        if(!companyId)return res.status(401).json({error:'Not authorization'})
        const users=await prisma.user.findMany({where:{companyId}})
        return res.json(users)
    }catch(error){
        console.error(error)
        return res.status(501).json({error:'Error get projects'})
    }
}

export const createObject=async(req:Request,res:Response)=>{
    try{
        const {title,address,customer}=req.body
        const role=req.user?.role
        if(role!=='OWNER'&&role!=='MANAGER')return res.status(403).json({error:'Forbidden'})
        const id=req.user?.companyId
        if(!id)return res.status(401).json({error:'Not authorization'})
        const company=await prisma.company.findFirst({where:{id}})
        if(!company)return
        const project=await prisma.project.create({data:{
            companyId:company.id,
            title,
            address,
            customer,
            startDate:new Date('2026-12-01'),
            endDate:new Date(new Date('2026-12-01').getTime()+7*24*60*60*1000)
        }})
        return res.status(201).json(project)
    }catch(error){
        console.error(error)
        return res.status(501).json({error:'Create object error'})
    }
}

export const createTechnic=async(req:Request,res:Response)=>{
    try{
        const id=req.user?.companyId
        const role=req.user?.role
        if(role!=='OWNER'&&role!=='MANAGER')return res.status(403).json({error:'Forbidden'})
        const {name,type,location}=req.body
        if(!id)return res.status(401).json({error:'Not authorization'})
        const company=await prisma.company.findFirst({where:{id}})
        if(!company)return
        const technic=await prisma.equipment.create({data:{
            companyId:company.id,
            name,
            type,
            location
        }})
        return res.status(201).json(technic)
    }catch(error){
        console.error(error)
        return res.status(501).json({error:'Create technic error'})
    }
}

export const createWorder=async(req:Request,res:Response)=>{
    try{
        const id=req.user?.companyId
        const role=req.user?.role
        if(role!=='OWNER'&&role!=='MANAGER')return res.status(403).json({error:'Forbidden'})
        const {email,password,name}=req.body
        if(!id)return res.status(401).json({error:'Not authorization'})
        const company=await prisma.company.findFirst({where:{id}})
        if(!company)return res.status(401).json({error:'Not authorization'})
        const worker=await prisma.user.create({data:{
            companyId:company.id,
            email,
            passwordHash:await bcrypt.hash(password,10),
            name,
            role:role?role:'WORKER'
        }})
        return res.status(201).json(worker)
    }catch(error){
        console.error(error)
        return res.status(501).json({error:'Create worker error'})
    }
}