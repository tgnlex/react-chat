import type { ClientToServerEvents, ServerToClientEvents } from './types/chat.ts';
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { saveMessage, getMessagesByRoom, getRooms, createRoom } from './lib/db.ts';
import { activeUsers, getUsersInRoom, isUsernameTaken } from './lib/users.ts';
import { createSystemMessage } from './lib/system.ts';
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
  socket.emit('room_list', getRooms());
  
  socket.on('create_room', (roomName, callback) => {
    const result = createRoom(roomName);
    if(!result.ok) {
      callback?.(result);
      return;
    }

    io.emit('room_list', getRooms());
    callback?.({ ok: true });
  });

  socket.on('join_room', ({room, username}, callback) => {
    const trimmedName = username.trim();
    if (!trimmedName) {
      callback?.({ ok: false, error: "Username cannot be empty"});
      return;
    }
    
    if (isUsernameTaken(trimmedName, socket.id)) {
      callback?.({ ok: false, error: `"${trimmedName}" is aleady taken, choose another name.`});
      return;
    }
    socket.join(room);
    activeUsers.set(socket.id, { username: trimmedName, room });
    console.info(`User ${socket.id} joined room ${room}`);

    const history = getMessagesByRoom(room);
    socket.emit('room_history', { room, messages: history });
    
    io.to(room).emit('room_users', { room, users: getUsersInRoom(room)});

    socket.to(room).emit('receive_message', createSystemMessage(room, `${trimmedName} joined #${room}`));
    callback?.({ ok: true });
  });

  socket.on('leave_room', (room) => {
    const user = activeUsers.get(socket.id);
    socket.leave(room);

    if (user && user.room === room) {
      activeUsers.delete(socket.id);
      io.to(room).emit('room_users', { room, users: getUsersInRoom(room) });
      socket.to(room).emit('user_stop_typing', { room, username: user.username });
      socket.to(room).emit('receive_message', createSystemMessage(room, `${user.username} left #${room}`));
    }
    console.info(`User ${socket.id} left room: ${room}`);
  });

  socket.on('send_message', (data) => {
    const savedMessage = saveMessage({ room: data.room, author: data.author, text: data.text, time: data.time });
    io.to(data.room).emit('receive_message', savedMessage);
  });
  
  socket.on('typing', ({ room, username }) => {
    socket.to(room).emit('user_typing', { room, username });
  });
  
  socket.on('stop_typing', ({ room, username}) => {
    socket.to(room).emit('user_stop_typing', { room, username });
  })

  socket.on('disconnect', () => {
    const user = activeUsers.get(socket.id);
    if (user) {
      const { username, room } = user;
      activeUsers.delete(socket.id);
      io.to(room).emit('room_users', { room, users: getUsersInRoom(room)});
      io.to(room).emit('receive_message', createSystemMessage(room, `${username} disconnected.`));
    }
    console.info(`User disconnected: ${socket.id}`);
  });
});

server.listen(app.get('port'), () => {
  console.info(`Server tunning on http://localhost:3000`);
})
