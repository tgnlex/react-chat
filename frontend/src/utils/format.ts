
export const formatTypingText = (users: string[]) => {
    if (users.length === 0) return '';
    if (users.length === 1) return `${users[0] }is typing...`;
    if (users.length === 2) return `${users[0]} and ${users[1]} are typing}`;
    return `${users.length} people are typing...`;
}
