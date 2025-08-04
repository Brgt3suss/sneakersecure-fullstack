import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

      console.log("Trying to login with:", { username, password });
      
    try {
      const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success) {
        setMessage('Login successful!');
         navigate('/home');
        // You can redirect to /home or save token here
        // window.location.href = "/home";
      } else {
        setMessage('Login failed: ' + (data.message || 'Invalid credentials'));
      }
    } catch (error) {
      setMessage('Error: ' + error.message);
    }
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '50px auto',
      padding: '25px',
      borderRadius: '12px',
      backgroundColor: '#FDEFF9',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center'
    }}>
      <h2 style={{ color: '#D6336C' }}>Login</h2>

      {/* Cute Meme Image */}
      <div style={{ marginBottom: '20px' }}>
        <img
          src="https://i.pinimg.com/474x/25/df/77/25df77e633f8593026d1175b55adaa85.jpg"
          alt="Meme"
          style={{
            width: '150px',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
          }}
        />
        <p style={{ fontStyle: 'italic', color: '#A83279' }}>Hope you're doing great! 👟💕</p>
      </div>

      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: '15px', textAlign: 'left' }}>
          <label style={{ color: '#6F2C91' }}>Username</label><br />
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '6px',
              border: '1px solid #D6336C',
              fontSize: '14px'
            }}
          />
        </div>
        <div style={{ marginBottom: '20px', textAlign: 'left' }}>
          <label style={{ color: '#6F2C91' }}>Password</label><br />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '6px',
              border: '1px solid #D6336C',
              fontSize: '14px'
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            width: '100%',
            backgroundColor: '#D6336C',
            color: 'white',
            padding: '10px',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer'
          }}
          onMouseOver={e => (e.target.style.backgroundColor = '#A83279')}
          onMouseOut={e => (e.target.style.backgroundColor = '#D6336C')}
        >
          Login
        </button>
      </form>

      {message && <p style={{ marginTop: '15px', color: '#A83279' }}>{message}</p>}

      <p style={{ marginTop: '20px' }}>
        Don’t have an account? <a href="/register" style={{ color: '#D6336C', textDecoration: 'underline' }}>Register here</a>
      </p>
    </div>
  );
}

export default Login;

