import type { ChatMessage, ServerToClientEvents, ClientToServerEvents } from '../types/chat.ts';
import {io, type Socket } from 'socket.io-client';

export const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io('http://localhost:3000');
