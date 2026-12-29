
export interface ChatMessage {
  id: number;
  author: string;
  text: string;
  time: string;
}

export interface ServerToClientEvents {
  receive_message: (data: ChatMessage) => void;
}

export interface ClientToServerEvents {
  send_message: (data: ChatMessage) => void;
}

