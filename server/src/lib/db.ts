import Database from 'better-sqlite3';
import type { ChatMessage } from '../types/chat.ts';

const db = new Database('chat.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      room TEXT NOT NULL,
      author TEXT NOT NULL,
      text TEXT NOT NULL,
      time TEXT NOT NULL
    )
`);

const insertStmt = db.prepare(`
  INSERT INTO messages (room, author, text, time)
  VALUES (@room, @author, @text, @time)
`);

const selectByRoomStmt = db.prepare(`
  SELECT id, room, author, text, time
  FROM messages
  WHERE room = ?
  ORDER BY id DESC
  LIMIT 50
`);

export function saveMessage(msg: Omit<ChatMessage, 'id'>): ChatMessage {
  const info = insertStmt.run(msg);
  return {
    ...msg,
    id: Number(info.lastInsertRowid)
  };
}

export function getMessagesByRoom(room: string) {
  const rows = selectByRoomStmt.all(room) as ChatMessage[];
  return rows.reverse();
}
