import express from 'express';
import { createServer } from "http";

import { Server } from "socket.io";
import route from './routes/chateRoute.ts';

import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { createChat, createGroup } from './controller/chatController.ts';
import { registerChatHandlers } from './SocketIO/SocketsHandle.ts';
// import { PrismaClient } from '../generated/client/index.js';


dotenv.config();

const port = process.env.PORT || 3000;
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});


app.use(express.json());

export const prisma = new PrismaClient()  

app.use('/chats',route)
// app.use('/users',route)

// io.on("connection", (socket) => {
//     socket.emit('me', socket.id);


//     console.log('connection success')
//     socket.on("send_message", async (data) => {
//         try {
//             const messages = await createChat(data);

//             io.to(data.group).emit('receive_message', messages);
//               console.log("Message received:", data);
//         } catch (error) {
//             console.log('error at:',error);
//             // io.to(data.group).emit('receive_message', { error: 'Failed to create chat' });
//         }
      
//     });

//     socket.on("join_group", async(data) => {
//         try {
//             const groups = await createGroup(data)
//             socket.join(data.group);
//             console.log(data)
//         } catch (error) {
//             console.log('error at:',error);
//             socket.emit('join_group_error', { error: 'Failed to join group' });
//         }
        
//         console.log(`User joined group: ${data.group}`);
//     });



//     socket.on("disconnect", () => {
//         console.log('User disconnected');
//     });
// });


io.on("connection", (socket) => {
  registerChatHandlers(io, socket);
});


httpServer.listen(port, () => {
    console.log(`Server running on port ${port}`);
});