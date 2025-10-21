var express = require('express');
var app = express();

const { createServer } = require("http");
const { Server } = require("socket.io");
const port =5000

const httpServer = createServer(app);

const io = new Server(httpServer, {
    
 cors: {
    origin: "*",    
    // origin:'http://localhost:3000',       
    methods: ["GET", "POST"]
  }
 });

const getInlineUser = () => {
  // Get all connected socket IDs
  const connectedSockets = io.of("/").sockets;

  // Convert Map to array
  const socks = Array.from(connectedSockets.values());

  // Assuming you attached a `user` object to each socket (socket.user)
  const users = socks.map((s) => s.user).filter(Boolean);

  return users;
};

const emittors = () => {
  io.emit("visitors", getInlineUser());
};


io.on("connection", (socket) => {
  console.log("Connected:", socket.id);

  socket.on("new_visitor", (data) => {
    // attach user info to the socket object
    socket.user = data.user;
    console.log("User joined:", data.user);
    emittors();
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    emittors(); // update user list
  });
});


httpServer.listen(port,()=>{
    console.log(`Server is running in port ${port}`)
})