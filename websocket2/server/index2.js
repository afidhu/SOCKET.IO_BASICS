var express = require('express');
var app = express();

const { createServer } = require("http");
const { Server } = require("socket.io");
const port = 5000
const cors = require('cors')

const httpServer = createServer(app);

const io = new Server(httpServer, {



  cors: {
    origin: "*",
    // origin:'http://localhost:3000',       
    methods: ["GET", "POST"]
  }
});

app.use(cors())

let users = [];
let rooms = [];
let chatList = [];


io.on("connection", (socket) => {
  socket.emit('me', socket.id);
  console.log(socket.id);
  users.push(socket.id);
  // console.log(`User connected: ${socket.id}, total users: ${users.length}`);  socket.broadcast.emit("message", "A user has connected");

  // socket.on("join_room", (data) => {
  //   socket.join(data);
  //   console.log("Room joined:", data);
  // });

  // socket.on("send_smg", (data) => {
  //   socket.to(data.rooms).emit("recieved_smg", data);
  //   console.log("Message:", data);
  // });


  socket.broadcast.emit("current_user", users);

  /////rooms logic/////
  socket.on("create_room", (data) => {
    const room = {
      id: rooms.length + 1,
      name: data,
      chat: []
    }
    // socket.join(data);
    rooms.push(room);
    socket.broadcast.emit('update_rooms', rooms);
    socket.emit('update_rooms', rooms);
    console.log("Room created:", rooms);
  });

  socket.emit('getAllUsers', users);

  socket.on("join_room", (data) => {
    socket.join(data);
    console.log("Room joined:", data);
  });
  socket.broadcast.emit("update_rooms", rooms);
  ///////////////////////

  socket.emit('getAllRooms', rooms);

  socket.on('sendMessages', (data) => {
    console.log('chat', data)
    chatList.push(data);
    //   rooms.map((room)=>{
    //     if(room.id===data.room){
    //       singleChat ={message:data.smg,author:data.id}
    //       room.chat.push(singleChat);
    //     }
    //   console.log("Message received:",data);
    // })
    console.log('chat', data)
    io.to(data.room).emit('chat_messagesData', data);
    // socket.broadcast.to(data.room).emit('chat_messagesData',chatList);

  });



//////////////HERE FLUTTER DEMO CHAT APP LOGIC/////////////////////

socket.on("join_group", (data) => {
    socket.join(data.group);
    console.log("Group joined:", data);
  });

socket.on("send_message", (data) => {
    console.log("Message received:", data);
    io.to(data.group).emit("receive_message", data);
  });

  socket.on('typing',(data)=>{
    console.log(data)
    socket.to(data.group).emit('typing_message',data.message)
  })

/////////////////////////////////////////////////////////////////////

  socket.on("disconnect", () => {
    socket.broadcast.emit("message", "A user has disconnected");
    users = users.filter((id) => id !== socket.id);
    socket.to().emit("current_user", users);
    socket.disconnect();
    // console.log(`User disconnected: ${socket.id}`);
    // const index = users.indexOf(socket.id);
    // if (index !== -1) users.splice(index, 1);
    console.log(`Remaining users: ${users.length}`);
  });
});


httpServer.listen(port, () => {
  console.log(`Server is running in port ${port}`)
})