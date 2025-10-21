import type { Request,  Response } from "express";
import { prisma } from "../index.ts";
import bcrypt from "bcrypt";

export const createChat =async(datas:any) => {

        try {
            const createchats = await prisma.chats.create({
                data:{
                    message:datas.message,
                    sender:datas.sender,
                    socketId:datas.socketId,
                    group:datas.group,
                }
        })
        return createchats
        } catch (error) {
            console.log('error at:',error);
        }

}

export const createGroup =async(data:any) => {

        const createGroup = await prisma.groups.create({
            data:{
                name:data.group,
            }
        })
        return createGroup

}