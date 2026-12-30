import type {ChatMessage} from './types.ts';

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


