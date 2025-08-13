import React, { useState } from 'react';
import { registerUser, loginUser } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import '../pages/RegisterPage.css';
import Navbar from '../components/Navbar';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const success = registerUser({ name, email, password });

    if (success) {
      loginUser({ email, password }); // Auto login
      alert("Registration successful! Redirecting...");
      navigate('/user');
    } else {
      setError('User already exists. Please use a different email.');
    }
  };

  return (
    <> <Navbar />
    <div className="container">
      <div className="card">
       
        <h2 className="register-title">Create New Account</h2>
        <form onSubmit={handleRegister} className="register-form">
          
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="register-error">{error}</p>}

          <button type="submit" className="register-button">
            Register
          </button>
        </form>
      </div>
    </div>
    </>
  );
}
