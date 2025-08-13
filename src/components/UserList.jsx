import QRCard from './QRCard';

export default function UserList({ users }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {users.map((u) => <QRCard key={u.email} user={u} />)}
    </div>
  );
}