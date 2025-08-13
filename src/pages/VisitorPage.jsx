import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import '../pages/VisitorPage.css';
import QRCard from '../components/QRCard';

export default function VisitorPage() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
    const sortedUsers = storedUsers.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    setUsers(sortedUsers);
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="visitor-page">
      <Navbar />
      <Header title="" />
      <div className="visitor-container">
        <h2 className="visitor-title">Available Users</h2>
        <input
          type="text"
          placeholder="Search by name or email"
          className="visitor-search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <table className="visitor-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>QR Code</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length ? (
              filteredUsers.map((user) => (
                <tr key={user.email} className="visitor-row">
                  <td className="visitor-name">{user.name}</td>
                  <td className="visitor-qr">
                    <QRCard user={user} small />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} className="no-users">No matching users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}