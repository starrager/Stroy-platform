import { Request,Response } from 'express'
import { PrismaClient } from '@prisma/client'

const prisma=new PrismaClient()

export const getRequests=async(req:Request,res:Response) =>{
    try{
        const companyId=req.user?.companyId
        const userId=req.user?.userId
        if(!companyId||!userId)return res.status(401).json({error:'Not authorization'})
        
        const requests=await prisma.request.findMany({
            where:{companyId:companyId},
            orderBy:{createdAt:'desc'}
        })

        res.json(requests)
    }catch(error){
        console.error(error)
        return res.status(500).json({error:'Error login'})
    }
}

export const createRequest=async(req:Request,res:Response)=>{
    try{
        const {email,name,phone,message}=req.body
        const companyId=req.user?.companyId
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
        const {status,id}=req.body
        if(!companyId)return res.status(401).json({error:'Not authorization'})

        const bd=await prisma.request.update({where:{id,companyId},data:{status}})
        return res.status(201).json({message:'Success updated a status'})
    }catch(error){
        console.error(error)
        return res.status(501).json({error:'Error update status'})
    }
}

export const deleteRequest=async(req:Request,res:Response)=>{
    try{
        const companyId=req.user?.companyId
        const id=Number(req.params.id)
        if(!companyId)return res.status(401).json({error:'Not authorization'})

        const request=await prisma.request.findFirst({where:{id,companyId}})
        if(request)await prisma.request.delete({where:{id,companyId}})
        else return res.status(401).json({error:'Not authorization'})
        return res.status(201).json({message:'Success deleted reqeust'})
    }catch(error){
        console.error(error)
        return res.status(501).json({error:'Error delete request'})
    }
}