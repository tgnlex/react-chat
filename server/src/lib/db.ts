import Database from 'better-sqlite3';
import { DEFAULT_ROOMS } from './constants.ts';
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

db.exec(`
    CREATE TABLE IF NOT EXISTS rooms (
      name TEXT PRIMARY KEY
    )
`)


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

const seedRoomStmt = db.prepare(`INSERT OR IGNORE INTO rooms (name) VALUES (?)`);
for (const defaultRoom of DEFAULT_ROOMS) {
  seedRoomStmt.run(defaultRoom);
}

const selectRoomStmt = db.prepare(`SELECT name FROM rooms ORDER BY rowid ASC`);
const insertRoomStmt = db.prepare(`INSERT INTO rooms (name) VALUES (?)`);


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

export function getRooms(): string[] {
  const rows = selectRoomStmt.all() as { name: string}[];
  return rows.map((row) => row.name);
}

export function createRoom(name: string): { ok: boolean; error?: string } {
  const normalized = name.trim().toLowerCase().replace(/^#+/, '').replace(/\s+/g, '-');

  if (!normalized) { return { ok: false, error: 'Room name cannot be empty' };}
  if (!/^[a-z0-9-_]+$/.test(normalized)) { return { ok: false, error: 'Use only letters, numbers, hyphens, or underscores.'};}

  try {
    insertRoomStmt.run(normalized);
    return { ok: true }
  } catch {
    return { ok: false, error: `#${normalized} already exists.`}
  }
}
