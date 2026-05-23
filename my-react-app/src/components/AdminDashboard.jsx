import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({ 
    totalOrders: 0, 
    pendingOrders: 0, 
    completedOrders: 0, 
    totalRevenue: 0 
  });
  const [orders, setOrders] = useState([]);
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCakeForm, setShowCakeForm] = useState(false);
  const [editingCake, setEditingCake] = useState(null);
  const [cakeForm, setCakeForm] = useState({
    name: '',
    price: '',
    description: '',
    image: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    checkAuthAndFetchData();
  }, [navigate]);

  const checkAuthAndFetchData = async () => {
    const token = localStorage.getItem('adminToken');
    const adminUser = localStorage.getItem('adminUser');
    
    console.log('🔐 Token exists:', !!token);
    console.log('👤 User data exists:', !!adminUser);
    
    if (!token || !adminUser) {
      console.log('❌ No auth data, redirecting to login');
      navigate('/admin/login');
      return;
    }

    try {
      const userData = JSON.parse(adminUser);
      console.log('✅ User data parsed:', userData);
      
      if (!userData.isAdmin) {
        console.log('❌ User is not admin');
        navigate('/admin/login');
        return;
      }
    } catch (e) {
      console.log('❌ Invalid user data in localStorage');
      navigate('/admin/login');
      return;
    }

    await fetchStats();
  };

  const fetchWithAuth = async (url) => {
    try {
      const token = localStorage.getItem('adminToken');
      
      if (!token) {
        throw new Error('No token available');
      }

      console.log(`🌐 Fetching: http://localhost:5000${url}`);
      
      const response = await fetch(`http://localhost:5000${url}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'same-origin'
      });

      console.log(`📊 Response status: ${response.status}`);

      if (response.status === 401 || response.status === 403) {
        console.log('❌ Token invalid or expired');
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin/login');
        return null;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('✅ API response:', data);
      return data;

    } catch (error) {
      console.error('❌ Fetch error:', error);
      setError(`Network error: ${error.message}`);
      return null;
    }
  };

  const fetchStats = async () => {
    setLoading(true);
    setError('');
    
    console.log('📈 Fetching stats...');
    const data = await fetchWithAuth('/api/admin/stats');
    
    if (data) {
      if (data.success) {
        setStats(data.stats || {
          totalOrders: 0,
          pendingOrders: 0,
          completedOrders: 0,
          totalRevenue: 0
        });
        console.log('✅ Stats loaded successfully');
      } else {
        setError(data.message || 'Failed to load statistics');
        console.log('❌ Stats API returned error:', data.message);
      }
    }
    
    setLoading(false);
  };

  const fetchOrders = async () => {
    setError('');
    console.log('📦 Fetching orders...');
    
    const data = await fetchWithAuth('/api/admin/orders');
    
    if (data) {
      if (data.success) {
        setOrders(data.orders || []);
        console.log(`✅ Loaded ${data.orders?.length || 0} orders`);
      } else {
        setError(data.message || 'Failed to load orders');
      }
    }
  };

  const fetchCakes = async () => {
    setError('');
    console.log('🎂 Fetching cakes...');
    
    const data = await fetchWithAuth('/api/admin/cakes');
    
    if (data) {
      if (data.success) {
        setCakes(data.cakes || []);
        console.log(`✅ Loaded ${data.cakes?.length || 0} cakes`);
      } else {
        setError(data.message || 'Failed to load cakes');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:5000/api/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        await fetchOrders();
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      setError('Failed to update order status');
    }
  };

  const resetCakeForm = () => {
    setCakeForm({
      name: '',
      price: '',
      description: '',
      image: ''
    });
    setEditingCake(null);
    setShowCakeForm(false);
  };

  const handleCakeFormChange = (e) => {
    setCakeForm({
      ...cakeForm,
      [e.target.name]: e.target.value
    });
  };

  const addOrUpdateCake = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('adminToken');
      const url = editingCake 
        ? `http://localhost:5000/api/admin/cakes/${editingCake._id}`
        : 'http://localhost:5000/api/admin/cakes';
      
      const method = editingCake ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(cakeForm)
      });

      if (response.ok) {
        await fetchCakes();
        resetCakeForm();
        setError('');
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to save cake');
      }
    } catch (error) {
      console.error('Error saving cake:', error);
      setError('Failed to save cake');
    }
  };

  const editCake = (cake) => {
    setEditingCake(cake);
    setCakeForm({
      name: cake.name,
      price: cake.price,
      description: cake.description || '',
      image: cake.image || ''
    });
    setShowCakeForm(true);
  };

  const deleteCake = async (cakeId) => {
    if (window.confirm('Are you sure you want to delete this cake?')) {
      try {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`http://localhost:5000/api/admin/cakes/${cakeId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          await fetchCakes();
          setError('');
        } else {
          const data = await response.json();
          setError(data.message || 'Failed to delete cake');
        }
      } catch (error) {
        console.error('Error deleting cake:', error);
        setError('Failed to delete cake');
      }
    }
  };

  useEffect(() => {
    if (activeTab === 'orders') {
      fetchOrders();
    } else if (activeTab === 'cakes') {
      fetchCakes();
    }
  }, [activeTab]);

  // STYLES MATCHING THE PREVIOUS THEME
  const styles = {
    container: {
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#f4e7de',
      fontFamily: "'Arial', sans-serif"
    },
    sidebar: {
      width: '280px',
      backgroundColor: '#7d5a50',
      color: '#f4e7de',
      padding: '30px 20px',
      boxSizing: 'border-box',
      boxShadow: '2px 0 10px rgba(125, 90, 80, 0.2)'
    },
    mainContent: {
      flex: '1',
      padding: '40px',
      backgroundColor: '#f4e7de',
      overflow: 'auto'
    },
    navButton: {
      display: 'block',
      width: '100%',
      padding: '15px 20px',
      margin: '12px 0',
      backgroundColor: '#8d6e63',
      color: '#f4e7de',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      textAlign: 'left',
      fontSize: '16px',
      transition: 'all 0.3s ease',
      fontWeight: '500'
    },
    activeNavButton: {
      display: 'block',
      width: '100%',
      padding: '15px 20px',
      margin: '12px 0',
      backgroundColor: '#d17c5c',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      textAlign: 'left',
      fontSize: '16px',
      fontWeight: 'bold',
      boxShadow: '0 4px 8px rgba(209, 124, 92, 0.3)'
    },
    logoutButton: {
      display: 'block',
      width: '100%',
      padding: '15px 20px',
      margin: '12px 0',
      backgroundColor: '#a1887f',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      textAlign: 'left',
      fontSize: '16px',
      marginTop: '40px',
      transition: 'all 0.3s ease'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '25px',
      margin: '30px 0'
    },
    statCard: {
      backgroundColor: '#fff',
      padding: '30px',
      borderRadius: '12px',
      textAlign: 'center',
      border: '2px solid #d17c5c',
      boxShadow: '0 4px 15px rgba(125, 90, 80, 0.1)',
      transition: 'transform 0.3s ease'
    },
    statNumber: {
      fontSize: '2.8em',
      fontWeight: 'bold',
      color: '#7d5a50',
      margin: '15px 0 0 0'
    },
    orderCard: {
      backgroundColor: '#fff',
      padding: '25px',
      margin: '20px 0',
      border: '2px solid #d17c5c',
      borderRadius: '12px',
      boxShadow: '0 2px 10px rgba(125, 90, 80, 0.1)',
      transition: 'transform 0.2s ease'
    },
    cakeCard: {
      backgroundColor: '#fff',
      padding: '25px',
      margin: '20px 0',
      border: '2px solid #d17c5c',
      borderRadius: '12px',
      boxShadow: '0 2px 10px rgba(125, 90, 80, 0.1)',
      transition: 'transform 0.2s ease'
    },
    errorMessage: {
      backgroundColor: '#ffeaa7',
      color: '#d63031',
      padding: '15px 20px',
      borderRadius: '8px',
      margin: '20px 0',
      border: '1px solid #fab1a0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    statusBadge: {
      padding: '6px 15px',
      borderRadius: '20px',
      fontSize: '13px',
      fontWeight: 'bold',
      marginLeft: '15px'
    },
    loading: {
      textAlign: 'center',
      padding: '50px',
      fontSize: '18px',
      color: '#7d5a50'
    },
    cakeGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
      gap: '25px',
      marginTop: '20px'
    },
    cakeForm: {
      backgroundColor: '#fff',
      padding: '30px',
      borderRadius: '12px',
      border: '2px solid #d17c5c',
      marginBottom: '30px',
      boxShadow: '0 4px 15px rgba(125, 90, 80, 0.1)'
    },
    formGroup: {
      marginBottom: '20px'
    },
    formLabel: {
      display: 'block',
      marginBottom: '8px',
      color: '#7d5a50',
      fontWeight: '600'
    },
    formInput: {
      width: '100%',
      padding: '12px 15px',
      border: '2px solid #d17c5c',
      borderRadius: '8px',
      fontSize: '16px',
      boxSizing: 'border-box',
      backgroundColor: '#fafafa'
    },
    formTextarea: {
      width: '100%',
      padding: '12px 15px',
      border: '2px solid #d17c5c',
      borderRadius: '8px',
      fontSize: '16px',
      minHeight: '100px',
      resize: 'vertical',
      boxSizing: 'border-box',
      backgroundColor: '#fafafa'
    },
    buttonPrimary: {
      backgroundColor: '#d17c5c',
      color: '#fff',
      border: 'none',
      padding: '12px 25px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '600',
      marginRight: '10px',
      transition: 'background-color 0.3s ease'
    },
    buttonSecondary: {
      backgroundColor: '#a1887f',
      color: '#fff',
      border: 'none',
      padding: '12px 25px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '600',
      transition: 'background-color 0.3s ease'
    },
    cakeActions: {
      display: 'flex',
      gap: '10px',
      marginTop: '15px'
    },
    addCakeButton: {
      backgroundColor: '#d17c5c',
      color: '#fff',
      border: 'none',
      padding: '12px 25px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '600',
      marginBottom: '20px',
      transition: 'background-color 0.3s ease'
    }
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={{
          textAlign: 'center', 
          marginBottom: '40px', 
          color: '#f4e7de',
          fontSize: '24px',
          fontWeight: 'bold'
        }}>
          Admin Dashboard
        </h2>
        
        <button 
          style={activeTab === 'dashboard' ? styles.activeNavButton : styles.navButton}
          onClick={() => setActiveTab('dashboard')}
          onMouseOver={(e) => e.target.style.backgroundColor = '#d17c5c'}
          onMouseOut={(e) => e.target.style.backgroundColor = activeTab === 'dashboard' ? '#d17c5c' : '#8d6e63'}
        >
          📊 Dashboard Overview
        </button>
        
        <button 
          style={activeTab === 'orders' ? styles.activeNavButton : styles.navButton}
          onClick={() => setActiveTab('orders')}
          onMouseOver={(e) => e.target.style.backgroundColor = '#d17c5c'}
          onMouseOut={(e) => e.target.style.backgroundColor = activeTab === 'orders' ? '#d17c5c' : '#8d6e63'}
        >
          📦 Order Management
        </button>
        
        <button 
          style={activeTab === 'cakes' ? styles.activeNavButton : styles.navButton}
          onClick={() => setActiveTab('cakes')}
          onMouseOver={(e) => e.target.style.backgroundColor = '#d17c5c'}
          onMouseOut={(e) => e.target.style.backgroundColor = activeTab === 'cakes' ? '#d17c5c' : '#8d6e63'}
        >
          🎂 Cake Management
        </button>
        
        <button 
          style={styles.logoutButton}
          onClick={handleLogout}
          onMouseOver={(e) => e.target.backgroundColor = '#8d6e63'}
          onMouseOut={(e) => e.target.backgroundColor = '#a1887f'}
        >
          🚪 Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <h1 style={{color: '#7d5a50', marginBottom: '10px', fontSize: '32px'}}>Admin Dashboard</h1>
        <p style={{color: '#8d6e63', marginBottom: '30px', fontSize: '16px'}}>
          Welcome to your cake shop management panel
        </p>
        
        {error && (
          <div style={styles.errorMessage}>
            <span>⚠️ {error}</span>
            <button 
              onClick={() => setError('')} 
              style={{
                background: 'none', 
                border: 'none', 
                color: '#d63031', 
                cursor: 'pointer',
                fontSize: '20px',
                fontWeight: 'bold'
              }}
            >
              ×
            </button>
          </div>
        )}
        
        {activeTab === 'dashboard' && (
          <div>
            <h2 style={{color: '#7d5a50', fontSize: '26px', marginBottom: '20px'}}>📈 Dashboard Overview</h2>
            
            {loading ? (
              <div style={styles.loading}>
                <div>Loading dashboard statistics...</div>
                <div style={{marginTop: '10px', fontSize: '14px', color: '#8d6e63'}}>
                  Please wait while we fetch your data
                </div>
              </div>
            ) : (
              <div style={styles.statsGrid}>
                <div style={styles.statCard}>
                  <h3 style={{color: '#7d5a50', margin: '0'}}>Total Orders</h3>
                  <p style={styles.statNumber}>{stats.totalOrders}</p>
                </div>
                <div style={styles.statCard}>
                  <h3 style={{color: '#7d5a50', margin: '0'}}>Pending Orders</h3>
                  <p style={styles.statNumber}>{stats.pendingOrders}</p>
                </div>
                <div style={styles.statCard}>
                  <h3 style={{color: '#7d5a50', margin: '0'}}>Completed Orders</h3>
                  <p style={styles.statNumber}>{stats.completedOrders}</p>
                </div>
                <div style={styles.statCard}>
                  <h3 style={{color: '#7d5a50', margin: '0'}}>Total Revenue</h3>
                  <p style={styles.statNumber}>₹{stats.totalRevenue}</p>
                </div>
              </div>
            )}
            
            {!loading && stats.totalOrders === 0 && (
              <div style={{textAlign: 'center', padding: '50px', color: '#8d6e63'}}>
                <h3>No data available</h3>
                <p>Start by creating some orders to see statistics here.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <h2 style={{color: '#7d5a50', fontSize: '26px', marginBottom: '20px'}}>📦 Order Management</h2>
            <p style={{color: '#8d6e63', fontSize: '16px'}}>Total orders: {orders.length}</p>
            
            {orders.length === 0 ? (
              <div style={{textAlign: 'center', padding: '50px', color: '#8d6e63'}}>
                <h3>No orders found</h3>
                <p>There are no orders in the system yet.</p>
              </div>
            ) : (
              orders.map(order => (
                <div key={order._id} style={styles.orderCard}>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <h3 style={{margin: '0', color: '#7d5a50'}}>Order #{order.orderNumber}</h3>
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: 
                        order.status === 'completed' ? '#27ae60' :
                        order.status === 'pending' ? '#f39c12' :
                        order.status === 'confirmed' ? '#3498db' : '#e74c3c',
                      color: 'white'
                    }}>
                      {order.status.toUpperCase()}
                    </span>
                  </div>
                  
                  <div style={{marginTop: '15px'}}>
                    <p><strong>👤 Customer:</strong> {order.name} ({order.email})</p>
                    <p><strong>🎂 Cake:</strong> {order.cakeName} - ₹{order.cakePrice}</p>
                    <p><strong>📅 Date Needed:</strong> {new Date(order.dateNeeded).toLocaleDateString()}</p>
                    <p><strong>🕒 Order Date:</strong> {new Date(order.orderDate).toLocaleDateString()}</p>
                  </div>
                  
                  <div style={{marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #ddd'}}>
                    <label style={styles.formLabel}><strong>Update Status:</strong></label>
                    <select 
                      value={order.status} 
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      style={{
                        padding: '10px',
                        border: '2px solid #d17c5c',
                        borderRadius: '6px',
                        backgroundColor: '#fafafa',
                        color: '#7d5a50'
                      }}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'cakes' && (
          <div>
            <h2 style={{color: '#7d5a50', fontSize: '26px', marginBottom: '20px'}}>🎂 Cake Management</h2>
            
            <button 
              style={styles.addCakeButton}
              onClick={() => setShowCakeForm(true)}
              onMouseOver={(e) => e.target.style.backgroundColor = '#b86b4f'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#d17c5c'}
            >
              ➕ Add New Cake
            </button>
            
            {showCakeForm && (
              <div style={styles.cakeForm}>
                <h3 style={{color: '#7d5a50', marginBottom: '20px'}}>
                  {editingCake ? 'Edit Cake' : 'Add New Cake'}
                </h3>
                <form onSubmit={addOrUpdateCake}>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Cake Name</label>
                    <input
                      type="text"
                      name="name"
                      value={cakeForm.name}
                      onChange={handleCakeFormChange}
                      style={styles.formInput}
                      required
                    />
                  </div>
                  
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Price (₹)</label>
                    <input
                      type="number"
                      name="price"
                      value={cakeForm.price}
                      onChange={handleCakeFormChange}
                      style={styles.formInput}
                      required
                    />
                  </div>
                  
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Description</label>
                    <textarea
                      name="description"
                      value={cakeForm.description}
                      onChange={handleCakeFormChange}
                      style={styles.formTextarea}
                    />
                  </div>
                  
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Image URL</label>
                    <input
                      type="url"
                      name="image"
                      value={cakeForm.image}
                      onChange={handleCakeFormChange}
                      style={styles.formInput}
                      placeholder="https://example.com/cake-image.jpg"
                    />
                  </div>
                  
                  <div>
                    <button type="submit" style={styles.buttonPrimary}>
                      {editingCake ? 'Update Cake' : 'Add Cake'}
                    </button>
                    <button 
                      type="button" 
                      style={styles.buttonSecondary}
                      onClick={resetCakeForm}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
            
            <p style={{color: '#8d6e63', fontSize: '16px'}}>Total cakes: {cakes.length}</p>
            
            {cakes.length === 0 ? (
              <div style={{textAlign: 'center', padding: '50px', color: '#8d6e63'}}>
                <h3>No cakes found</h3>
                <p>Add your first cake to get started!</p>
              </div>
            ) : (
              <div style={styles.cakeGrid}>
                {cakes.map(cake => (
                  <div key={cake._id} style={styles.cakeCard}>
                    {cake.image && (
                      <img 
                        src={cake.image} 
                        alt={cake.name} 
                        style={{
                          width: '100%',
                          height: '200px',
                          objectFit: 'cover',
                          borderRadius: '8px',
                          marginBottom: '15px'
                        }} 
                      />
                    )}
                    
                    <h3 style={{margin: '0 0 10px 0', color: '#7d5a50'}}>{cake.name}</h3>
                    <p style={{fontSize: '20px', fontWeight: 'bold', color: '#d17c5c', margin: '0 0 10px 0'}}>
                      ₹{cake.price}
                    </p>
                    
                    {cake.description && (
                      <p style={{color: '#8d6e63', margin: '10px 0'}}>{cake.description}</p>
                    )}
                    
                    <div style={styles.cakeActions}>
                      <button 
                        style={styles.buttonPrimary}
                        onClick={() => editCake(cake)}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#b86b4f'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#d17c5c'}
                      >
                        ✏️ Edit
                      </button>
                      <button 
                        style={styles.buttonSecondary}
                        onClick={() => deleteCake(cake._id)}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#8d6e63'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#a1887f'}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;