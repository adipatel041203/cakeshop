import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { orderData, cake } = location.state || {};
    
    const [paymentLoading, setPaymentLoading] = useState(false);
    const [paymentError, setPaymentError] = useState(null);

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async () => {
        setPaymentLoading(true);
        setPaymentError(null);

        try {
            // Load Razorpay script
            const scriptLoaded = await loadRazorpayScript();
            if (!scriptLoaded) {
                throw new Error('Razorpay SDK failed to load');
            }

            // Create order on your backend
            const response = await fetch('http://localhost:5000/api/create-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    amount: orderData.cakePrice * 100, // Amount in paise
                    currency: 'INR',
                    receipt: `receipt_${Date.now()}`,
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to create order');
            }

            const { order } = await response.json();

            // Razorpay options
            const options = {
                key: 'YOUR_RAZORPAY_KEY_ID', // You'll get this from Razorpay dashboard
                amount: order.amount,
                currency: order.currency,
                name: 'Wishk & Wish Cakes',
                description: `Order for ${orderData.cakeName}`,
                order_id: order.id,
                handler: async function (response) {
                    // Payment successful
                    await verifyPayment(response);
                },
                prefill: {
                    name: orderData.name,
                    email: orderData.email,
                    contact: '', // You can add phone number field to order form
                },
                theme: {
                    color: '#8D6E63' // Match your website theme
                },
                modal: {
                    ondismiss: function() {
                        setPaymentLoading(false);
                    }
                }
            };

            const razorpay = new window.Razorpay(options);
            razorpay.open();

        } catch (error) {
            console.error('Payment error:', error);
            setPaymentError(error.message);
        } finally {
            setPaymentLoading(false);
        }
    };

    const verifyPayment = async (paymentResponse) => {
        try {
            const verifyResponse = await fetch('http://localhost:5000/api/verify-payment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    razorpay_order_id: paymentResponse.razorpay_order_id,
                    razorpay_payment_id: paymentResponse.razorpay_payment_id,
                    razorpay_signature: paymentResponse.razorpay_signature,
                    orderData: orderData
                }),
            });

            if (verifyResponse.ok) {
                const result = await verifyResponse.json();
                if (result.success) {
                    // Payment verified successfully
                    alert('Payment successful! Your order has been confirmed.');
                    navigate('/my-orders');
                } else {
                    throw new Error('Payment verification failed');
                }
            } else {
                throw new Error('Payment verification failed');
            }
        } catch (error) {
            console.error('Payment verification error:', error);
            alert('Payment verification failed. Please contact support.');
        }
    };

    const styles = {
        container: {
            minHeight: '100vh',
            background: '#FFF9F4',
            padding: '40px 20px',
            marginTop: '100px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        },
        paymentCard: {
            background: '#FFFFFF',
            padding: '40px',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            border: '1px solid rgba(141, 110, 99, 0.1)',
            maxWidth: '500px',
            width: '100%',
            textAlign: 'center'
        },
        title: {
            fontSize: '2.2rem',
            fontFamily: "'Playfair Display', serif",
            color: '#3E2723',
            marginBottom: '10px'
        },
        subtitle: {
            color: '#8D6E63',
            fontSize: '1.1rem',
            marginBottom: '30px'
        },
        orderSummary: {
            background: '#FFF9F4',
            padding: '20px',
            borderRadius: '8px',
            marginBottom: '30px',
            textAlign: 'left'
        },
        summaryItem: {
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '10px',
            color: '#3E2723'
        },
        total: {
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '15px',
            paddingTop: '15px',
            borderTop: '1px solid #8D6E63',
            fontWeight: 'bold',
            fontSize: '1.2rem',
            color: '#3E2723'
        },
        payButton: {
            background: '#8D6E63',
            color: '#FFFFFF',
            border: 'none',
            padding: '15px 40px',
            borderRadius: '8px',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            width: '100%',
            marginBottom: '15px'
        },
        payButtonDisabled: {
            background: '#CCCCCC',
            color: '#666666',
            cursor: 'not-allowed'
        },
        backButton: {
            background: 'transparent',
            color: '#8D6E63',
            border: '1px solid #8D6E63',
            padding: '15px 40px',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            width: '100%'
        },
        errorMessage: {
            color: '#D32F2F',
            background: '#FFEBEE',
            padding: '10px',
            borderRadius: '4px',
            marginBottom: '20px',
            fontSize: '0.9rem'
        },
        loadingText: {
            color: '#8D6E63',
            fontSize: '1rem'
        }
    };

    if (!orderData) {
        return (
            <div style={styles.container}>
                <div style={styles.paymentCard}>
                    <h2 style={styles.title}>Order Not Found</h2>
                    <p style={styles.subtitle}>Please complete the order form first.</p>
                    <button 
                        onClick={() => navigate('/cakes')}
                        style={styles.backButton}
                    >
                        Back to Cakes
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.paymentCard}>
                <h2 style={styles.title}>Complete Your Order</h2>
                <p style={styles.subtitle}>Secure payment powered by Razorpay</p>

                {paymentError && (
                    <div style={styles.errorMessage}>
                        Error: {paymentError}
                    </div>
                )}

                <div style={styles.orderSummary}>
                    <h3 style={{color: '#3E2723', marginBottom: '15px'}}>Order Summary</h3>
                    <div style={styles.summaryItem}>
                        <span>Cake:</span>
                        <span>{orderData.cakeName}</span>
                    </div>
                    <div style={styles.summaryItem}>
                        <span>Flavor:</span>
                        <span>{orderData.cakeFlavor}</span>
                    </div>
                    <div style={styles.summaryItem}>
                        <span>Size:</span>
                        <span>{orderData.cakeSize}</span>
                    </div>
                    <div style={styles.summaryItem}>
                        <span>Delivery Date:</span>
                        <span>{new Date(orderData.dateNeeded).toLocaleDateString()}</span>
                    </div>
                    <div style={styles.total}>
                        <span>Total Amount:</span>
                        <span>₹{orderData.cakePrice}</span>
                    </div>
                </div>

                <button 
                    onClick={handlePayment}
                    disabled={paymentLoading}
                    style={{
                        ...styles.payButton,
                        ...(paymentLoading ? styles.payButtonDisabled : {})
                    }}
                >
                    {paymentLoading ? 'Processing...' : `Pay ₹${orderData.cakePrice}`}
                </button>

                <button 
                    onClick={() => navigate(-1)}
                    style={styles.backButton}
                >
                    Back to Order Form
                </button>

                {paymentLoading && (
                    <p style={styles.loadingText}>Opening secure payment gateway...</p>
                )}

                <div style={{marginTop: '20px', fontSize: '0.8rem', color: '#8D6E63'}}>
                    🔒 Your payment is secure and encrypted
                </div>
            </div>
        </div>
    );
};

export default Payment;