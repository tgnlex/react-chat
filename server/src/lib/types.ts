export interface ChatMessage {
  id: number;
  room: string;
  author: string;
  text:  string;
  time: string;
  isSystem?: boolean;
}

export interface ServerToClientEvents {
  receive_message: (data: ChatMessage) => void;
  room_history: (data: { room: string; messages: ChatMessage[] }) => void;
  room_users: (data: { room: string; users: string[] }) => void;
  user_typing: (data: { room: string; username: string }) => void;
  user_stop_typing: (data: { room: string; username: string}) => void;
}

export interface ClientToServerEvents {
  join_room: (room: string) => void;
  leave_room: (room: string) => void;
  send_message: (data: ChatMessage) => void;
  typing: (data: { room: string; username: string }) => void;
  stop_type: (data: { room: string; username: string }) => void;
}
