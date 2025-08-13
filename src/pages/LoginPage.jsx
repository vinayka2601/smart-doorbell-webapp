import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import React from 'react';
import '../pages/LoginPage.css'; // Make sure path is correct
import { registerUser, loginUser } from '../utils/auth';
import Navbar from '../components/Navbar';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const success = loginUser({ email, password });
    if (success) {
      navigate('/user');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <>
      <Navbar />
   <div className="container">
     
      <div className="card">
        <h2 className="login-title">Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
    </>
  );
}
