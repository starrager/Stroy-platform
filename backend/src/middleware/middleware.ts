import jwt from 'jsonwebtoken'
import { Request,Response,NextFunction } from 'express'

export const middleware=(req:Request,res:Response,next:NextFunction)=>{
    const header=req.headers.authorization
    if(!header)return res.status(401).json({error:'No token'})

    const token=header.split(' ')[1]
    if(!token)return res.status(401).json({error:'No token'})

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET as string)as{
            userId:number,
            companyId:number,
            role:string
        }
        req.user=decoded
        next()
    }catch(error){
        console.error(error)
        return res.status(401).json({error:'Wrong token'})
    }
}