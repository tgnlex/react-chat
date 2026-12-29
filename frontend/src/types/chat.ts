
export interface ChatMessage {
  id: number;
  room: string;
  author: string;
  text: string;
  time: string;
}

export interface ServerToClientEvents {
  receive_message: (data: ChatMessage) => void;
}

export interface ClientToServerEvents {
  join_room: (room: string) => void;
  leave_room: (room: string) => void;
  send_message: (data: ChatMessage) => void;
}

