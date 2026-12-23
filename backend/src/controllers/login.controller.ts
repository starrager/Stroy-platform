import { Request,Response } from 'express'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const prisma=new PrismaClient()

export const login=async(req:Request,res:Response) =>{
    try{
        const {email,password}=req.body

        const user=await prisma.user.findUnique({where:{email:email}})
        if(!user)return res.status(401).json({error:'Wrong password or user not found'})
        
        const auth=await bcrypt.compare(password,user.passwordHash)
        if(!auth)return res.status(401).json({error:'Wrong password or user not found'})
        
        const token=jwt.sign({
                userId:user.id,
                companyId:user.companyId,
                role:user.role
            },
            process.env.JWT_SECRET as string,
            {expiresIn:'12h'}
        )

        return res.json({token,user:{id:user.id,name:user.name,email:user.email,role:user.role,companyId:user.companyId}})
    }catch(error){
        console.error(error)
        return res.status(500).json({error:'Error login'})
    }
}