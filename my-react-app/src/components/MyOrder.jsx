import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [cancellingOrder, setCancellingOrder] = useState(null);
    const navigate = useNavigate();

    // Fetch orders from backend - UPDATED with authentication headers
    const fetchOrders = async () => {
        try {
            // Get authentication token from localStorage
            const token = localStorage.getItem('authToken');
            
            if (!token) {
                // Redirect to login if no token found
                navigate('/login');
                return;
            }

            const response = await fetch("http://localhost:5000/api/orders", {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                if (response.status === 401) {
                    // Token is invalid or expired, redirect to login
                    localStorage.removeItem('authToken');
                    navigate('/login');
                    return;
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            if (data.success) {
                setOrders(data.orders);
            } else {
                throw new Error(data.message || 'Failed to fetch orders');
            }
        } catch (err) {
            console.error("Error fetching orders:", err);
            setError(err.message);
            
            // Handle authentication errors
            if (err.message.includes('401') || err.message.includes('token') || err.message.includes('Unauthorized')) {
                localStorage.removeItem('authToken');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Cancel order function - UPDATED with authentication headers
    const cancelOrder = async (orderId) => {
        if (!window.confirm("Are you sure you want to cancel this order? This action cannot be undone.")) {
            return;
        }

        setCancellingOrder(orderId);

        try {
            // Get authentication token from localStorage
            const token = localStorage.getItem('authToken');
            
            if (!token) {
                navigate('/login');
                return;
            }

            const response = await fetch(`http://localhost:5000/api/orders/${orderId}/cancel`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                if (response.status === 401) {
                    // Token is invalid or expired
                    localStorage.removeItem('authToken');
                    navigate('/login');
                    return;
                }
                throw new Error('Failed to cancel order');
            }

            const result = await response.json();

            if (result.success) {
                // Remove the cancelled order from the local orders state
                setOrders(orders.filter(order => order._id !== orderId));
                alert('Order cancelled successfully!');
            } else {
                throw new Error(result.message || 'Failed to cancel order');
            }
        } catch (err) {
            console.error("Error cancelling order:", err);
            alert(`Error cancelling order: ${err.message}`);
            
            // Handle authentication errors
            if (err.message.includes('401') || err.message.includes('token') || err.message.includes('Unauthorized')) {
                localStorage.removeItem('authToken');
                navigate('/login');
            }
        } finally {
            setCancellingOrder(null);
        }
    };

    // Format date for display
    const formatDate = (dateString) => {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    // Check if order can be cancelled (only pending or confirmed orders)
    const canCancelOrder = (order) => {
        return order.status === 'pending' || order.status === 'confirmed';
    };

    // Get status badge color - updated to match header colors
    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return { background: '#FFF9F4', color: '#8D6E63', border: '1px solid #8D6E63' };
            case 'confirmed': return { background: '#FFF9F4', color: '#3E2723', border: '1px solid #3E2723' };
            case 'completed': return { background: '#FFF9F4', color: '#4CAF50', border: '1px solid #4CAF50' };
            case 'cancelled': return { background: '#FFF9F4', color: '#F44336', border: '1px solid #F44336' };
            default: return { background: '#FFF9F4', color: '#8D6E63', border: '1px solid #8D6E63' };
        }
    };

    // Styles matching header color scheme
    const styles = {
        container: {
            minHeight: '100vh',
            background: '#FFF9F4',
            padding: '20px',
        },
        content: {
            maxWidth: '1200px',
            margin: '0 auto'
        },
        header: {
            textAlign: 'center',
            marginBottom: '40px',
            marginTop: '20px'
        },
        title: {
            fontSize: '2.5rem',
            fontFamily: "'Playfair Display', serif",
            color: '#3E2723',
            textAlign: 'center',    
            fontWeight: '400'

        },
        subtitle: {
            color: '#8D6E63',
            fontSize: '1.2rem',
            margin: '0'
        },
        emptyState: {
            background: '#FFFFFF',
            borderRadius: '16px',
            padding: '60px 40px',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            border: '1px solid rgba(141, 110, 99, 0.1)'
        },
        emptyIcon: {
            fontSize: '5rem',
            marginBottom: '20px'
        },
        emptyTitle: {
            fontSize: '2rem',
            color: '#3E2723',
            marginBottom: '10px',
            fontFamily: "'Playfair Display', serif"
        },
        emptyText: {
            color: '#8D6E63',
            fontSize: '1.1rem',
            marginBottom: '30px'
        },
        browseButton: {
            background: '#8D6E63',
            color: '#FFFFFF',
            border: 'none',
            padding: '12px 30px',
            borderRadius: '8px',
            fontSize: '1.1rem',
            cursor: 'pointer',
            transition: 'all 0.3s ease-in-out'
        },
        orderCard: {
            background: '#FFFFFF',
            borderRadius: '16px',
            marginBottom: '25px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            border: '1px solid rgba(141, 110, 99, 0.1)',
            overflow: 'hidden'
        },
        orderHeader: {
            background: 'linear-gradient(135deg, #FFF9F4 0%, #FBEEE6 100%)',
            padding: '25px 30px',
            borderBottom: '1px solid rgba(141, 110, 99, 0.2)'
        },
        orderDetails: {
            padding: '30px'
        },
        sectionTitle: {
            color: '#3E2723',
            fontSize: '1.3rem',
            marginBottom: '20px',
            fontFamily: "'Playfair Display', serif",
            fontWeight: '600'
        },
        infoText: {
            color: '#8D6E63',
            fontSize: '1rem',
            marginBottom: '8px'
        },
        label: {
            fontWeight: '600',
            color: '#3E2723'
        },
        actionButtons: {
            display: 'flex',
            gap: '15px',
            marginTop: '20px',
            flexWrap: 'wrap'
        },
        cancelButton: {
            background: '#F44336',
            color: '#FFFFFF',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            fontSize: '0.9rem',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            fontWeight: '600'
        },
        cancelButtonDisabled: {
            background: '#CCCCCC',
            color: '#666666',
            cursor: 'not-allowed'
        },
        viewButton: {
            background: '#8D6E63',
            color: '#FFFFFF',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            fontSize: '0.9rem',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            fontWeight: '600',
            textDecoration: 'none',
            display: 'inline-block'
        },
        summaryCard: {
            background: '#FFFFFF',
            borderRadius: '16px',
            padding: '25px 30px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            border: '1px solid rgba(141, 110, 99, 0.1)',
            marginTop: '30px'
        },
        loadingSpinner: {
            border: '3px solid #f3f3f3',
            borderTop: '3px solid #8D6E63',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            animation: 'spin 1s linear infinite',
            margin: '0 auto'
        },
        errorBox: {
            background: '#FFF9F4',
            padding: '30px',
            borderRadius: '16px',
            textAlign: 'center',
            border: '1px solid rgba(141, 110, 99, 0.2)',
            maxWidth: '500px',
            margin: '0 auto'
        },
        errorTitle: {
            color: '#3E2723',
            fontSize: '1.5rem',
            marginBottom: '10px'
        },
        errorText: {
            color: '#8D6E63',
            marginBottom: '20px'
        },
        retryButton: {
            background: '#8D6E63',
            color: '#FFFFFF',
            border: 'none',
            padding: '10px 25px',
            borderRadius: '8px',
            cursor: 'pointer'
        },
        cancellationNote: {
            background: '#FFF9F4',
            padding: '15px',
            borderRadius: '8px',
            border: '1px solid #8D6E63',
            marginTop: '15px',
            fontSize: '0.9rem',
            color: '#8D6E63'
        }
    };

    // Add CSS animation for spinner
    const spinnerStyle = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    .browse-button:hover {
      background: #3E2723;
      transform: translateY(-2px);
    }
    
    .retry-button:hover {
      background: #3E2723;
    }
    
    .cancel-button:hover:not(:disabled) {
      background: #D32F2F;
      transform: translateY(-1px);
    }
    
    .view-button:hover {
      background: #3E2723;
      transform: translateY(-1px);
    }
  `;

    if (loading) {
        return (
            <div style={styles.container}>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
                    <div>
                        <div style={styles.loadingSpinner}></div>
                        <p style={{ textAlign: 'center', color: '#8D6E63', marginTop: '20px', fontSize: '1.1rem' }}>
                            Loading your orders...
                        </p>
                    </div>
                </div>
                <style>{spinnerStyle}</style>
            </div>
        );
    }

    if (error) {
        return (
            <div style={styles.container}>
                <div style={styles.errorBox}>
                    <p style={styles.errorTitle}>Error loading orders</p>
                    <p style={styles.errorText}>{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        style={styles.retryButton}
                        className="retry-button"
                    >
                        Try Again
                    </button>
                </div>
                <style>{spinnerStyle}</style>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <style>{spinnerStyle}</style>
            <div style={styles.content}>
                {/* Header */}
                <div style={styles.header}>
                    <h1 style={styles.title}>My Orders</h1>
                    <p style={styles.subtitle}>View and track your cake orders</p>
                </div>

                {/* Orders List */}
                {orders.length === 0 ? (
                    <div style={styles.emptyState}>
                        <div style={styles.emptyIcon}>🎂</div>
                        <h3 style={styles.emptyTitle}>No orders yet</h3>
                        <p style={styles.emptyText}>
                            You haven't placed any orders yet. Start by ordering a delicious cake!
                        </p>
                        <button
                            onClick={() => navigate("/cakes")}
                            style={styles.browseButton}
                            className="browse-button"
                        >
                            Browse Cakes
                        </button>
                    </div>
                ) : (
                    <div>
                        {orders.map((order) => (
                            <div key={order._id || order.orderNumber} style={styles.orderCard}>
                                {/* Order Header */}
                                <div style={styles.orderHeader}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                                        <div>
                                            <h3 style={{ color: '#3E2723', fontSize: '1.5rem', margin: '0 0 5px 0', fontFamily: "'Playfair Display', serif" }}>
                                                {order.cakeName}
                                            </h3>
                                            <p style={{ color: '#8D6E63', margin: '0', fontSize: '0.9rem' }}>
                                                Order #: {order.orderNumber}
                                            </p>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                                            <span style={{
                                                padding: '6px 15px',
                                                borderRadius: '20px',
                                                fontSize: '0.9rem',
                                                fontWeight: '600',
                                                ...getStatusColor(order.status)
                                            }}>
                                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                            </span>
                                            <p style={{ color: '#3E2723', fontSize: '1.3rem', fontWeight: 'bold', margin: '0' }}>
                                                ₹{order.cakePrice}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Order Details */}
                                <div style={styles.orderDetails}>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                                        {/* Customer Info */}
                                        <div>
                                            <h4 style={styles.sectionTitle}>Customer Information</h4>
                                            <p style={styles.infoText}><span style={styles.label}>Name:</span> {order.name}</p>
                                            <p style={styles.infoText}><span style={styles.label}>Email:</span> {order.email}</p>
                                            <p style={styles.infoText}><span style={styles.label}>Order Date:</span> {formatDate(order.orderDate)}</p>
                                        </div>

                                        {/* Order Details */}
                                        <div>
                                            <h4 style={styles.sectionTitle}>Order Details</h4>
                                            <p style={styles.infoText}><span style={styles.label}>Flavor:</span> {order.cakeFlavor}</p>
                                            <p style={styles.infoText}><span style={styles.label}>Size:</span> {order.cakeSize}</p>
                                            <p style={styles.infoText}><span style={styles.label}>Date Needed:</span> {formatDate(order.dateNeeded)}</p>
                                            {order.cakeMessage && (
                                                <p style={styles.infoText}><span style={styles.label}>Message:</span> "{order.cakeMessage}"</p>
                                            )}
                                        </div>

                                        {/* Design Preferences */}
                                        <div>
                                            <h4 style={styles.sectionTitle}>Design Preferences</h4>
                                            <div style={styles.infoText}>
                                                {order.designPreferences ? (
                                                    <p style={{ margin: '0' }}>{order.designPreferences}</p>
                                                ) : (
                                                    <p style={{ color: '#8D6E63', fontStyle: 'italic', margin: '0' }}>
                                                        No specific preferences provided
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div style={styles.actionButtons}>
                                        {canCancelOrder(order) && (
                                            <button
                                                onClick={() => cancelOrder(order._id)}
                                                disabled={cancellingOrder === order._id}
                                                style={{
                                                    ...styles.cancelButton,
                                                    ...(cancellingOrder === order._id ? styles.cancelButtonDisabled : {})
                                                }}
                                                className="cancel-button"
                                            >
                                                {cancellingOrder === order._id ? 'Cancelling...' : 'Cancel Order'}
                                            </button>
                                        )}
                                        {order.status === 'cancelled' && (
                                            <div style={styles.cancellationNote}>
                                                This order has been cancelled. Contact support for refund inquiries.
                                            </div>
                                        )}
                                        {order.status === 'completed' && (
                                            <div style={styles.cancellationNote}>
                                                This order has been completed. Thank you for your purchase!
                                            </div>
                                        )}
                                    </div>

                                    {/* Timeline */}
                                    <div style={{ marginTop: '30px', paddingTop: '25px', borderTop: '1px solid rgba(141, 110, 99, 0.2)' }}>
                                        <h4 style={styles.sectionTitle}>Order Timeline</h4>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', color: order.status !== 'pending' ? '#4CAF50' : '#8D6E63' }}>
                                                <div style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    background: order.status !== 'pending' ? '#4CAF50' : '#8D6E63',
                                                    marginRight: '8px'
                                                }}></div>
                                                Ordered
                                            </div>
                                            <div style={{ color: '#8D6E63' }}>→</div>
                                            <div style={{ display: 'flex', alignItems: 'center', color: order.status === 'confirmed' || order.status === 'completed' ? '#4CAF50' : '#8D6E63' }}>
                                                <div style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    background: order.status === 'confirmed' || order.status === 'completed' ? '#4CAF50' : '#8D6E63',
                                                    marginRight: '8px'
                                                }}></div>
                                                Confirmed
                                            </div>
                                            <div style={{ color: '#8D6E63' }}>→</div>
                                            <div style={{ display: 'flex', alignItems: 'center', color: order.status === 'completed' ? '#4CAF50' : '#8D6E63' }}>
                                                <div style={{
                                                    width: '12px',
                                                    height: '12px',
                                                    borderRadius: '50%',
                                                    background: order.status === 'completed' ? '#4CAF50' : '#8D6E63',
                                                    marginRight: '8px'
                                                }}></div>
                                                Completed
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Orders Summary */}
                {orders.length > 0 && (
                    <div style={styles.summaryCard}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                            <div>
                                <h3 style={{ color: '#3E2723', fontSize: '1.5rem', margin: '0 0 5px 0', fontFamily: "'Playfair Display', serif" }}>
                                    Order Summary
                                </h3>
                                <p style={{ color: '#8D6E63', margin: '0' }}>
                                    Total orders: {orders.length}
                                </p>
                                <p style={{ color: '#8D6E63', margin: '0', fontSize: '0.9rem' }}>
                                    Active orders: {orders.filter(order => order.status !== 'cancelled' && order.status !== 'completed').length}
                                </p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ color: '#3E2723', fontSize: '2rem', fontWeight: 'bold', margin: '0' }}>
                                    ₹{orders.reduce((total, order) => total + order.cakePrice, 0)}
                                </p>
                                <p style={{ color: '#8D6E63', margin: '0' }}>Total amount</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrders;