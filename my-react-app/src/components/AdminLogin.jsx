  import React, { useState } from 'react';
  import { useNavigate } from 'react-router-dom';

  const AdminLogin = () => {
    const [formData, setFormData] = useState({
      email: '',
      password: ''
    });

    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      setIsLoading(true);
      setMessage('');
      
      try {
        // Use the admin-specific login endpoint
        const response = await fetch('http://localhost:5000/api/admin/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
          // Store admin token and user data
          localStorage.setItem('adminToken', data.token);
          localStorage.setItem('adminUser', JSON.stringify(data.user));
          setMessage('Admin login successful! Redirecting...');
          setIsError(false);
          
          setTimeout(() => {
            navigate('/admin/admindashboard');
          }, 1000);
          // In your AdminLogin.jsx, after successful login, add:
  console.log('Login response:', data);
  localStorage.setItem('adminToken', data.token);
  localStorage.setItem('adminUser', JSON.stringify(data.user));
  console.log('Token stored in localStorage:', localStorage.getItem('adminToken'));
        } else {
          setMessage(data.message || 'Admin login failed');
          setIsError(true);
        }
      } catch (error) {
        setMessage('Network error. Please try again later.');
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    const styles = {
      container: {
        minHeight: '100vh',
        background: '#FFF9F4',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      },
      loginBox: {
        background: '#FFFFFF',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        width: '100%',
        maxWidth: '400px'
      },
      title: {
        textAlign: 'center',
        color: '#3E2723',
        fontSize: '2rem',
        fontFamily: "'Playfair Display', serif",
        marginBottom: '30px'
      },
      input: {
        width: '100%',
        padding: '12px',
        marginBottom: '20px',
        border: '1px solid #8D6E63',
        borderRadius: '8px',
        fontSize: '16px',
        background: '#FFF9F4',
        boxSizing: 'border-box'
      },
      button: {
        width: '100%',
        padding: '12px',
        background: '#8D6E63',
        color: '#FFFFFF',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
      },
      buttonDisabled: {
        background: '#CCCCCC',
        cursor: 'not-allowed'
      },
      message: {
        padding: '10px',
        borderRadius: '5px',
        marginBottom: '20px',
        textAlign: 'center',
        fontSize: '14px'
      },
      error: {
        background: '#FFEBEE',
        color: '#C62828',
        border: '1px solid #FFCDD2'
      },
      success: {
        background: '#E8F5E8',
        color: '#2E7D32',
        border: '1px solid #C8E6C9'
      },
    };

    return (
      <div style={styles.container}>
        <div style={styles.loginBox}>
          <h2 style={styles.title}>Admin Login</h2>
          
          {message && (
            <div style={{
              ...styles.message,
              ...(isError ? styles.error : styles.success)
            }}>
              {message}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Admin Email"
              value={formData.email}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <button 
              type="submit" 
              disabled={isLoading}
              style={{
                ...styles.button,
                ...(isLoading ? styles.buttonDisabled : {})
              }}
              onMouseOver={(e) => !isLoading && (e.target.style.background = '#3E2723')}
              onMouseOut={(e) => !isLoading && (e.target.style.background = '#8D6E63')}
            >
              {isLoading ? 'Logging in...' : 'Login as Admin'}
            </button>
          </form>
          
        </div>
      </div>
    );
  };

  export default AdminLogin;