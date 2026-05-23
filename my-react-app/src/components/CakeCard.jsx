import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CakeCard() {
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch cakes from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/cakes")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setCakes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching cakes:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Handle order button click - pass cake data
  const handleOrderNow = (cake) => {
    navigate(`/order/${cake._id}`, { 
      state: { 
        cakeData: cake 
      } 
    });
  };

  // Handle image loading errors
  const handleImageError = (e) => {
    e.target.style.display = "none";
  };

  // Styles matching header color scheme
  const styles = {
    container: {
      minHeight: '100vh',
      background: '#FFF9F4',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px',
    },
    title: {
             fontSize: '2.5rem',
            fontFamily: "'Playfair Display', serif",
            color: '#3E2723',
            textAlign: 'center',
            marginBottom: '50px',
            fontWeight: '400'
    },
    cakesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '30px',
      maxWidth: '1200px',
      width: '100%',
      margin: '0 auto'
    },
    cakeCard: {
      background: '#FFFFFF',
      borderRadius: '16px',
      padding: '25px',
      textAlign: 'center',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
      border: '1px solid rgba(141, 110, 99, 0.1)',
      transition: 'all 0.3s ease',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    },
    cakeImage: {
      width: '100%',
      height: '250px',
      objectFit: 'cover',
      borderRadius: '12px',
      marginBottom: '20px'
    },
    noImage: {
      height: '250px',
      background: '#FFF9F4',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#8D6E63',
      fontSize: '1.1rem',
      marginBottom: '20px',
      border: '2px dashed #8D6E63'
    },
    cakeName: {
      fontSize: '1.5rem',
      color: '#3E2723',
      fontFamily: "'Playfair Display', serif",
      margin: '0 0 10px 0',
      fontWeight: '600'
    },
    cakeDescription: {
      color: '#8D6E63',
      fontSize: '1rem',
      lineHeight: '1.5',
      margin: '0 0 15px 0',
      flex: '1'
    },
    cakePrice: {
      color: '#3E2723',
      fontSize: '1.4rem',
      fontWeight: 'bold',
      margin: '10px 0 20px 0'
    },
    orderButton: {
      background: '#8D6E63',
      color: '#FFFFFF',
      border: 'none',
      padding: '12px 30px',
      borderRadius: '8px',
      fontSize: '1.1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: 'auto'
    },
    loadingContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '50vh',
      flexDirection: 'column'
    },
    loadingSpinner: {
      border: '4px solid #f3f3f3',
      borderTop: '4px solid #8D6E63',
      borderRadius: '50%',
      width: '50px',
      height: '50px',
      animation: 'spin 1s linear infinite',
      marginBottom: '20px'
    },
    loadingText: {
      color: '#8D6E63',
      fontSize: '1.2rem'
    },
    errorContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '50vh',
      flexDirection: 'column',
      textAlign: 'center'
    },
    errorTitle: {
      color: '#3E2723',
      fontSize: '1.5rem',
      marginBottom: '10px'
    },
    errorText: {
      color: '#8D6E63',
      marginBottom: '20px',
      maxWidth: '400px'
    },
    retryButton: {
      background: '#8D6E63',
      color: '#FFFFFF',
      border: 'none',
      padding: '10px 25px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '600'
    },
    emptyState: {
      textAlign: 'center',
      padding: '60px 20px',
      background: '#FFFFFF',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
      maxWidth: '500px',
      margin: '0 auto'
    },
    emptyIcon: {
      fontSize: '4rem',
      marginBottom: '20px',
      color: '#8D6E63'
    },
    emptyTitle: {
      color: '#3E2723',
      fontSize: '1.8rem',
      marginBottom: '10px',
      fontFamily: "'Playfair Display', serif"
    },
    emptyText: {
      color: '#8D6E63',
      fontSize: '1.1rem',
      marginBottom: '20px'
    }
  };

  // Add CSS animations and hover effects
  const styleRules = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    .cake-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
    }
    
    .order-button:hover {
      background: #3E2723;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    .retry-button:hover {
      background: #3E2723;
    }
    
    @media (max-width: 768px) {
      .cakes-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .title {
        font-size: 2.5rem;
      }
    }
  `;

  // Inject styles
  const styleElement = document.createElement('style');
  styleElement.textContent = styleRules;
  document.head.appendChild(styleElement);

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loadingSpinner}></div>
        <p style={styles.loadingText}>Loading delicious cakes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <p style={styles.errorTitle}>Error loading cakes</p>
        <p style={styles.errorText}>{error}</p>
        <button 
          onClick={() => window.location.reload()}
          style={styles.retryButton}
          className="retry-button"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Wishk & Wish Cakes</h1>

      <div style={styles.cakesGrid} className="cakes-grid">
        {cakes.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🎂</div>
            <h3 style={styles.emptyTitle}>No cakes available</h3>
            <p style={styles.emptyText}>
              We're busy baking new creations! Check back soon for our delicious cake collection.
            </p>
          </div>
        ) : (
          cakes.map((cake) => (
            <div 
              key={cake._id} 
              style={styles.cakeCard}
              className="cake-card"
            >
              {/* Cake Image */}
              {cake.image ? (
                <img
                  src={cake.image}
                  alt={cake.name}
                  style={styles.cakeImage}
                  onError={handleImageError}
                />
              ) : (
                <div style={styles.noImage}>
                  <span>No Image Available</span>
                </div>
              )}

              {/* Cake Info */}
              <h3 style={styles.cakeName}>{cake.name}</h3>
              <p style={styles.cakeDescription}>{cake.description}</p>

              {/* Price */}
              <p style={styles.cakePrice}>₹{cake.price}</p>

              {/* Order Now Button */}
              <button 
                onClick={() => handleOrderNow(cake)}
                style={styles.orderButton}
                className="order-button"
              >
                Order Now
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CakeCard;