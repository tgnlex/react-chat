
export function createSystemMessage(room: string, text: string): ChatMessage {
  return {
    id: Date.now() + Math.random(),
    room: room,
    author: 'System',
    text: text,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    isSystem: true,
  }
}

