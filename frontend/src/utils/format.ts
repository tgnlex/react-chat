
export const formatTypingText = (users: string[]) => {
    if (users.length === 0) return '';
    if (users.length === 1) return `${users[0] }is typing...`;
    if (users.length === 2) return `${users[0]} and ${users[1]} are typing}`;
    return `${users.length} people are typing...`;
}

export function normalizeRoomName(name: string): string {
    return name.trim().toLowerCase().replace(/^#+/, '').replace(/\s+/g, '-');
}

export function formatTimestamp(date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'});
}
