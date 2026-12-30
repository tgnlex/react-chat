export type ClientData = { room: string; username: string; }
export interface JoinResponse {
  ok: boolean;
  error?: string;
}

export interface ChatMessage {
  id: number;
  room: string;
  author: string;
  text: string;
  time: string;
  isSystem?: boolean;
}


export interface ServerToClientEvents {
  receive_message: (data: ChatMessage) => void;
  room_history: (data: { room: string; messages: ChatMessage[] }) => void;
  room_users: (data: { room: string; users: string[] }) => void;
  user_typing: (data: ClientData) => void;
  user_stop_typing: (data: ClientData) => void;
}

export interface ClientToServerEvents {
  join_room: (data: ClientData, callback?: (response: JoinResponse) => void) => void;
  leave_room: (room: string) => void;
  send_message: (data: ChatMessage) => void;
  typing: (data: ClientData) => void;
  stop_typing: (data: ClientData) => void;
}

