import type { ClientToServerEvents, ServerToClientEvents } from './lib/types.ts';
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { saveMessage, getMessagesByRoom } from './lib/db.ts';
const app = express();

app.use(cors());

app.set('port', 3000);
app.set('client', 'http://localhost:5173');

const server = http.createServer(app);

const io = new Server<ClientToServerEvents, ServerToClientEvents>(server, {
  cors: {
    origin: app.get('client'),
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.info(`Uesr connected: ${socket.id}`);
  socket.on('join_room', (room) => {
    socket.join(room);
    console.info(`User ${socket.id} joined room ${room}`);

    const history = getMessagesByRoom(room);
    socket.emit('room_history', { room, messages: history });
  });
  socket.on('leave_room', (room) => {
    socket.leave(room);
    console.info(`User ${socket.id} left room: ${room}`);
  });

  socket.on('send_message', (data) => {
    const savedMessage = saveMessage({ room: data.room, author: data.author, text: data.text, time: data.time });
    io.to(data.room).emit('receive_message', savedMessage);
  });

  socket.on('disconnect', () => {
    console.info(`User disconnected: ${socket.id}`);
  });
});

server.listen(app.get('port'), () => {
  console.info(`Server tunning on http://localhost:3000`);
})
