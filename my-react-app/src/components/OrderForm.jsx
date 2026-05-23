import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const OrderCakeForm = () => {
  const { cakeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [cake, setCake] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dateNeeded: "",
    cakeFlavor: "",
    cakeMessage: "",
    cakeSize: "",
    designPreferences: "",
  });

  // Function to validate token
  const validateToken = () => {
    const token = localStorage.getItem('authToken');
    if (!token) return false;

    try {
      // Check if token is expired (basic validation)
      const payload = JSON.parse(atob(token.split('.')[1]));
      const isExpired = payload.exp * 1000 < Date.now();
      
      if (isExpired) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        return false;
      }
      return true;
    } catch (error) {
      // If token is invalid, remove it
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      return false;
    }
  };

  useEffect(() => {
    // Validate token first
    if (!validateToken()) {
      alert('Your session has expired. Please login again.');
      navigate('/login');
      return;
    }

    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('user');
    
    console.log('Token found:', !!token);
    console.log('User data found:', !!userData);
    
    if (!token) {
      alert('Please login to place an order');
      navigate('/login');
      return;
    }

    // Pre-fill form with user data
    if (userData) {
      try {
        const userObj = JSON.parse(userData);
        setUser(userObj);
        setFormData(prev => ({
          ...prev,
          name: userObj.name || "",
          email: userObj.email || ""
        }));
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }

    if (location.state?.cakeData) {
      setCake(location.state.cakeData);
      setLoading(false);
    } else if (cakeId) {
      fetch(`http://localhost:5000/api/cakes/${cakeId}`)
        .then(res => {
          if (!res.ok) {
            throw new Error('Cake not found');
          }
          return res.json();
        })
        .then(data => {
          setCake(data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Error fetching cake:", err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [cakeId, location.state, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate token before submission
    if (!validateToken()) {
      alert('Your session has expired. Please login again.');
      navigate('/login');
      return;
    }

    setSubmitting(true);

    const token = localStorage.getItem('authToken');
    
    console.log('Submitting with token:', token);
    
    if (!token) {
      alert('Please login to place an order');
      navigate('/login');
      setSubmitting(false);
      return;
    }

    const orderData = {
      ...formData,
      cakeId: cake?._id || cakeId,
      cakeName: cake?.name || 'Custom Cake',
      cakePrice: cake?.price || 0,
      orderDate: new Date().toISOString()
    };

    console.log('Order data:', orderData);

    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(orderData),
      });

      console.log('Response status:', response.status);

      if (response.status === 401 || response.status === 403) {
        // Token is invalid, redirect to login
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        alert('Your session has expired. Please login again.');
        navigate('/login');
        return;
      }

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();
      console.log('Order successful:', data);
      alert("Your cake order has been submitted successfully!");
      navigate("/my-orders");
      
    } catch (error) {
      console.error("Error submitting order:", error);
      alert(`Error submitting order: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <p style={styles.loadingText}>Loading cake details...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.orderCake}>
        {user && (
          <div style={styles.userInfo}>
            <p style={styles.userText}>Ordering as: <strong>{user.name}</strong> ({user.email})</p>
          </div>
        )}

        {cake && (
          <div style={styles.cakeInfo}>
            <h3 style={styles.cakeTitle}>Ordering: {cake.name}</h3>
            <p style={styles.cakeDescription}>{cake.description}</p>
            <p style={styles.cakePrice}>Price: ₹{cake.price}</p>
          </div>
        )}

        <h2 style={styles.title}>Order a Cake</h2>
        <p style={styles.subtitle}>
          Fill out the form below to place an order for {cake ? cake.name : "your custom cake"}. 
          We will get in touch to discuss the details and finalize your order.
        </p>

        <form onSubmit={handleSubmit} style={styles.orderForm}>
          <div style={styles.row}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={submitting}
              style={styles.input}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={submitting}
              style={styles.input}
            />
          </div>

          <div style={styles.row}>
            <input
              type="date"
              name="dateNeeded"
              value={formData.dateNeeded}
              onChange={handleChange}
              required
              disabled={submitting}
              style={styles.input}
              min={new Date().toISOString().split('T')[0]}
            />
            <select
              name="cakeFlavor"
              value={formData.cakeFlavor}
              onChange={handleChange}
              required
              disabled={submitting}
              style={styles.select}
            >
              <option value="">Select Cake Flavor</option>
              <option value="chocolate">Chocolate</option>
              <option value="vanilla">Vanilla</option>
              <option value="red velvet">Red Velvet</option>
              <option value="butterscotch">Butterscotch</option>
            </select>
          </div>

          <div style={styles.row}>
            <input
              type="text"
              name="cakeMessage"
              placeholder="Cake Message (e.g., Happy Birthday)"
              value={formData.cakeMessage}
              onChange={handleChange}
              disabled={submitting}
              style={styles.input}
            />
            <select
              name="cakeSize"
              value={formData.cakeSize}
              onChange={handleChange}
              required
              disabled={submitting}
              style={styles.select}
            >
              <option value="">Select Cake Size</option>
              <option value="1-tier">1 Tier (Serves 10-15)</option>
              <option value="2-tier">2 Tier (Serves 20-30)</option>
              <option value="3-tier">3 Tier (Serves 40-50)</option>
            </select>
          </div>

          <textarea
            name="designPreferences"
            placeholder="Design Preferences (e.g., Color theme, decorations, specific design ideas)"
            value={formData.designPreferences}
            onChange={handleChange}
            rows="4"
            disabled={submitting}
            style={styles.textarea}
          />

          <button 
            type="submit" 
            disabled={submitting}
            style={submitting ? styles.submitBtnDisabled : styles.submitBtn}
          >
            {submitting ? 'Submitting...' : 'Submit Order'}
          </button>
        </form>
      </div>
    </div>
  );
};

// Styles remain the same...
const styles = {
  container: {
    minHeight: '100vh',
    background: '#FFF9F4',
    padding: '20px',
  },
  orderCake: {
    maxWidth: '800px',
    margin: '0 auto',
    background: '#FFFFFF',
    padding: '40px 30px',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    border: '1px solid rgba(141, 110, 99, 0.1)'
  },
  userInfo: {
    background: '#E8F5E8',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px',
    borderLeft: '4px solid #4CAF50'
  },
  userText: {
    margin: 0,
    color: '#2E7D32',
    fontSize: '1rem'
  },
  cakeInfo: {
    background: 'linear-gradient(135deg, #FFF9F4 0%, #FBEEE6 100%)',
    padding: '25px',
    borderRadius: '12px',
    marginBottom: '30px',
    borderLeft: '4px solid #8D6E63'
  },
  cakeTitle: {
    color: '#3E2723',
    fontSize: '1.8rem',
    fontFamily: "'Playfair Display', serif",
    margin: '0 0 10px 0',
    fontWeight: '600'
  },
  cakeDescription: {
    color: '#8D6E63',
    fontSize: '1.1rem',
    margin: '0 0 10px 0',
    lineHeight: '1.5'
  },
  cakePrice: {
    color: '#3E2723',
    fontSize: '1.4rem',
    fontWeight: 'bold',
    margin: '0'
  },
  title: {
    textAlign: 'center',
    fontSize: '2.5rem',
    fontFamily: "'Playfair Display', serif",
    color: '#3E2723',
    margin: '0 0 10px 0',
    fontWeight: '400'
  },
  subtitle: {
    textAlign: 'center',
    color: '#8D6E63',
    fontSize: '1.1rem',
    margin: '0 0 40px 0',
    lineHeight: '1.6'
  },
  orderForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px'
  },
  row: {
    display: 'flex',
    gap: '20px'
  },
  input: {
    flex: 1,
    padding: '15px',
    border: '1px solid #8D6E63',
    borderRadius: '8px',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.3s ease',
    background: '#FFF9F4',
    color: '#3E2723'
  },
  select: {
    flex: 1,
    padding: '15px',
    border: '1px solid #8D6E63',
    borderRadius: '8px',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.3s ease',
    background: '#FFF9F4',
    color: '#3E2723',
    cursor: 'pointer'
  },
  textarea: {
    padding: '15px',
    border: '1px solid #8D6E63',
    borderRadius: '8px',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.3s ease',
    background: '#FFF9F4',
    color: '#3E2723',
    resize: 'vertical',
    minHeight: '120px'
  },
  submitBtn: {
    padding: '16px 40px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    background: '#8D6E63',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    alignSelf: 'center',
    minWidth: '200px'
  },
  submitBtnDisabled: {
    padding: '16px 40px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    background: '#CCCCCC',
    color: '#666666',
    border: 'none',
    borderRadius: '8px',
    cursor: 'not-allowed',
    alignSelf: 'center',
    minWidth: '200px'
  },
  loadingContainer: {
    minHeight: '100vh',
    background: '#FFF9F4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '100px'
  },
  loadingText: {
    color: '#8D6E63',
    fontSize: '1.2rem'
  }
};

export default OrderCakeForm;