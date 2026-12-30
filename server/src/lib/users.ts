import type {ChatMessage} from '../types/chat.ts';

export const activeUsers = new Map<string, { username: string; room: string}>();

export function getUsersInRoom(room: string): string[] {
  const users: string[] = [];
  for (const user of activeUsers.values()) {
    if (user.room === room) {
      users.push(user.username)
    }
  }
  return users;
}

export function isUsernameTaken(username: string, excludeSocketId?: string): boolean {
  const normalized = username.trim().toLowerCase();
  for (const [id, user] of activeUsers.entries()) {
    if (id !== excludeSocketId && user.username.trim().toLowerCase() === normalized) {
      return true;
    }
  }
  return false;
}
