
interface UserListProps {
  users: string[];
  currentUser: string;
}


function UserList(props: UserListProps) {
  const { users, currentUser } = props;
  return (
    <aside className="user-sidebar">
      <div className="user-sidebar-header">
        <h3>Online - {users.length}</h3>
      </div>
      <ul className="user-list">
      {users.map((user, index) => (
        <li key={`${user}-${index}`} className="user-item">
          <span className="status-dot" />
          <span>
            {user} {user === currentUser ? '(you)': ''}
          </span>
        </li>
      ))}
      </ul>
    </aside>
  );
}


export default UserList;
