export interface ChatMessage {
  id: number;
  author: string;
  text:  string;
  time: string;
}

export interface ServerToClientEvents {
  receive_message: (data: ChatMessage) => void;
  room_history: (data: { room: stringp; messages: ChatMessage[] }) => void;
}

export interface ClientToServerEvents {
  join_room: (room: string) => void;
  leave_room: (room: string) => void;
  send_message: (data: ChatMessage) => void;
}
