import { useEffect, useState } from 'react';
// import { getCurrentUser } from '../utils/storage';
import QRCard from '../components/QRCard';
import Header from '../components/Header';
import '../pages/UserPage.css'; // Ensure the path is correct
import { registerUser, loginUser } from '../utils/auth';
import { getCurrentUser } from '../utils/auth';
import Navbar from '../components/Navbar';


export default function UserPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  return (
    <div className="user-page">
      <Navbar />
      <Header title="Your QR Code & Info" />
      <div className="user-container">
        {user ? (
          <>
            <h2 className="user-title">Welcome, {user.name}</h2>
            <QRCard user={user} />
          </>
        ) : (
          <p className="user-error">User not found. Please login again.</p>
        )}
      </div>
    </div>
  );
}
