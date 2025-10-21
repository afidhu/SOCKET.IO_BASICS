const express = require('express');
const { createServer } = require('node:http');
const { join } = require('node:path');

const app = express();
const server = createServer(app);
const port =4000


const { Server } = require('socket.io');
const io = new Server(server,
    {
         cors: {
    origin: "*",    
    // origin:'http://localhost:3000',       
    methods: ["GET", "POST"]
  }
    }
);


app.get('/', (req, res) => {
  res.sendFile(join(__dirname, 'index3.html'));
});

io.on('connection', (socket) => {
  console.log('a user connected');
});

server.listen(port, () => {
  console.log(`server running at ${port}`);
});