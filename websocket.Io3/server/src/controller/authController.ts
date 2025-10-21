import type { Request,  Response } from "express";
import { prisma } from "../index.ts";
import bcrypt from "bcrypt";

export const createuser =async(req: Request, resp: Response) => {
    try {
        const createuser =await prisma.users.create({
            data:{
                username:'afidhu',
                password:'123',
            }
        })
        return resp.status(201).json(createuser)   
    } catch (error) {
        resp.status(500).json({message: 'Internal Server Error'})
    }

}