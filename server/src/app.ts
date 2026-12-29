import type { ClientToServerEvents, ServerToClientEvents } from './lib/types.ts';
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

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
  });
  socket.on('leave_room', (room) => {
    socket.leave(room);
    console.info(`User ${socket.id} left room: ${room}`);
  });

  socket.on('send_message', (data) => {
    io.to(data.room).emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.info(`User disconnected: ${socket.id}`);
  });
});

server.listen(app.get('port'), () => {
  console.info(`Server tunning on http://localhost:3000`);
})
