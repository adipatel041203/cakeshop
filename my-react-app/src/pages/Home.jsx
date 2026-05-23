import { useState } from "react";
import Logo from '../assets/Logo_2.png';
import cakeImg from "../assets/beautiful_cake.png";
import CakeCard from '../components/CakeCard';
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();
    const [orderModalOpen, setOrderModalOpen] = useState(false);
    const [selectedCake, setSelectedCake] = useState(null);

    const handleOrderNow = (cake) => {
        navigate(`/order/${cake._id}`, { state: { cakeData: cake } });
    };

    const closeModal = () => {
        setOrderModalOpen(false);
        setSelectedCake(null);
    };

    const handleOrderSubmit = (e) => {
        e.preventDefault();
        alert("Order placed! (Demo)");
        closeModal();
    };

    // Styles matching header color scheme
    const styles = {
        container: {
            minHeight: '100vh',
            background: '#FFF9F4',

        },
        heroSection: {
            background: 'linear-gradient(135deg, #FFF9F4 0%, #FBEEE6 100%)',
            padding: '80px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '1px solid rgba(141, 110, 99, 0.1)'
        },
        heroContent: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '1200px',
            width: '100%',
            gap: '60px',
            flexWrap: 'wrap'
        },
        heroText: {
            flex: '1',
            minWidth: '300px',
            textAlign: 'left'
        },
        heroTitle: {
            fontSize: '3.5rem',
            fontFamily: "'Playfair Display', serif",
            color: '#3E2723',
            marginBottom: '20px',
            fontWeight: '400',
            lineHeight: '1.2'
        },
        heroSubtitle: {
            fontSize: '1.3rem',
            color: '#8D6E63',
            marginBottom: '30px',
            lineHeight: '1.6'
        },
        ctaButton: {
            background: '#8D6E63',
            color: '#FFFFFF',
            border: 'none',
            padding: '15px 40px',
            borderRadius: '8px',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            textDecoration: 'none',
            display: 'inline-block'
        },
        heroImage: {
            flex: '1',
            minWidth: '300px',
            textAlign: 'center'
        },
        cakeImage: {
            maxWidth: '100%',
            height: 'auto',
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            maxHeight: '500px'
        },
        section: {
            padding: '10px 20px',
            maxWidth: '1200px',
            margin: '0 auto'
        },
        sectionTitle: {
            fontSize: '2.5rem',
            fontFamily: "'Playfair Display', serif",
            color: '#3E2723',
            textAlign: 'center',
            marginBottom: '50px',
            fontWeight: '400'
        },
        whyChooseGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '30px',
            marginTop: '40px'
        },
        whyBox: {
            background: '#FFFFFF',
            padding: '30px 20px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            border: '1px solid rgba(141, 110, 99, 0.1)',
            transition: 'transform 0.3s ease'
        },
        whyIcon: {
            fontSize: '2.5rem',
            color: '#8D6E63',
            marginBottom: '15px'
        },
        whyText: {
            fontSize: '1.1rem',
            color: '#3E2723',
            fontWeight: '600'
        },
        reviewsSection: {
            background: 'linear-gradient(135deg, #FFF9F4 0%, #FBEEE6 100%)',
            padding: '80px 20px'
        },
        reviewContainer: {
            maxWidth: '800px',
            margin: '0 auto'
        },
        reviewQuote: {
            borderLeft: '4px solid #8D6E63',
            paddingLeft: '25px',
            marginBottom: '30px',
            background: '#FFFFFF',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
        },
        reviewText: {
            fontSize: '1.1rem',
            color: '#3E2723',
            lineHeight: '1.6',
            marginBottom: '15px',
            fontStyle: 'italic'
        },
        reviewAuthor: {
            color: '#8D6E63',
            fontWeight: '600',
            fontSize: '1rem'
        },
        modalOverlay: {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        },
        modalContent: {
            background: '#FFFFFF',
            padding: '40px',
            borderRadius: '16px',
            maxWidth: '500px',
            width: '90%',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            border: '1px solid rgba(141, 110, 99, 0.1)'
        },
        modalTitle: {
            color: '#3E2723',
            fontSize: '2rem',
            fontFamily: "'Playfair Display', serif",
            marginBottom: '20px'
        },
        modalInput: {
            width: '100%',
            padding: '12px',
            border: '1px solid #8D6E63',
            borderRadius: '8px',
            marginBottom: '15px',
            fontSize: '1rem',
            background: '#FFF9F4',
            color: '#3E2723'
        },
        modalButton: {
            background: '#8D6E63',
            color: '#FFFFFF',
            border: 'none',
            padding: '12px 30px',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            marginRight: '10px'
        },
        modalCloseButton: {
            background: 'transparent',
            color: '#8D6E63',
            border: '1px solid #8D6E63',
            padding: '12px 30px',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
        }
    };

    // Add hover effects
    const styleRules = `
        .cta-button:hover {
            background: #3E2723;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .why-box:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
        }
        
        .modal-button:hover {
            background: #3E2723;
            transform: translateY(-1px);
        }
        
        .modal-close-button:hover {
            background: #8D6E63;
            color: #FFFFFF;
        }
        
        input:focus {
            border-color: #3E2723;
            box-shadow: 0 0 0 2px rgba(62, 39, 35, 0.1);
            outline: none;
        }
        
        @media (max-width: 768px) {
            .hero-content {
                flex-direction: column;
                text-align: center;
            }
            
            .hero-text {
                text-align: center;
            }
        }
    `;

    // Inject styles
    const styleElement = document.createElement('style');
    styleElement.textContent = styleRules;
    document.head.appendChild(styleElement);

    return (
        <div style={styles.container}>
            {/* Hero Section */}
            <section style={styles.heroSection}>
                <div style={styles.heroContent}>
                    <div style={styles.heroText}>
                        <h1 style={styles.heroTitle}>
                            Celebrate Sweet Moments with Wishk & Wish
                        </h1>
                        <p style={styles.heroSubtitle}>
                            Custom handcrafted cakes made with love and premium ingredients. 
                            Perfect for every celebration - birthdays, anniversaries, weddings, and special occasions.
                        </p>
                        <button 
                            onClick={() => navigate('/cakes')}
                            style={styles.ctaButton}
                            className="cta-button"
                        >
                            Explore Our Cakes
                        </button>
                    </div>
                    <div style={styles.heroImage}>
                        <img
                            src={cakeImg}
                            alt="Beautiful Custom Cake"
                            style={styles.cakeImage}
                        />
                    </div>
                </div>
            </section>

            {/* Featured Cakes Section */}
            <section style={styles.section}>
                <CakeCard onOrderNow={handleOrderNow} />
            </section>

            {/* Why Choose Us Section */}
            <section style={{...styles.section, background: '#FFF9F4'}}>
                <h2 style={styles.sectionTitle}>Why Choose Wishk & Wish?</h2>
                <div style={styles.whyChooseGrid}>
                    <div style={styles.whyBox} className="why-box">
                        <div style={styles.whyIcon}>🥚</div>
                        <div style={styles.whyText}>100% Eggless Options</div>
                    </div>
                    <div style={styles.whyBox} className="why-box">
                        <div style={styles.whyIcon}>🎨</div>
                        <div style={styles.whyText}>Custom Designs</div>
                    </div>
                    <div style={styles.whyBox} className="why-box">
                        <div style={styles.whyIcon}>🌿</div>
                        <div style={styles.whyText}>Premium Ingredients</div>
                    </div>
                    <div style={styles.whyBox} className="why-box">
                        <div style={styles.whyIcon}>🚚</div>
                        <div style={styles.whyText}>Free Local Delivery</div>
                    </div>
                </div>
            </section>

            {/* Customer Reviews Section */}
            <section style={styles.reviewsSection}>
                <div style={styles.reviewContainer}>
                    <h2 style={{...styles.sectionTitle, color: '#3E2723'}}>What Our Customers Say</h2>
                    <div style={styles.reviewQuote}>
                        <p style={styles.reviewText}>
                            "Absolutely delighted with the custom cake! It was beautiful and
                            delicious. Highly recommended!"
                        </p>
                        <footer style={styles.reviewAuthor}>- Emma S. ★★★★★</footer>
                    </div>
                    <div style={styles.reviewQuote}>
                        <p style={styles.reviewText}>
                            "The birthday cake was beyond expectations! Moist, flavorful, and
                            beautifully decorated."
                        </p>
                        <footer style={styles.reviewAuthor}>- David R. ★★★★★</footer>
                    </div>
                    <div style={styles.reviewQuote}>
                        <p style={styles.reviewText}>
                            "Ordered a cake for our anniversary – it looked stunning and tasted
                            even better. Thank you!"
                        </p>
                        <footer style={styles.reviewAuthor}>- Sophia L. ★★★★★</footer>
                    </div>
                </div>
            </section>

            {/* Order Modal */}
            {orderModalOpen && selectedCake && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modalContent}>
                        <h2 style={styles.modalTitle}>Order: {selectedCake.name}</h2>
                        {selectedCake.image && (
                            <img 
                                src={selectedCake.image} 
                                alt={selectedCake.name} 
                                style={{
                                    width: '100%',
                                    borderRadius: '8px',
                                    marginBottom: '20px',
                                    maxHeight: '200px',
                                    objectFit: 'cover'
                                }} 
                            />
                        )}
                        <p style={{color: '#8D6E63', marginBottom: '10px'}}>{selectedCake.description}</p>
                        <p style={{color: '#3E2723', fontWeight: 'bold', marginBottom: '20px', fontSize: '1.2rem'}}>
                            Price: ₹{selectedCake.price}
                        </p>
                        <form onSubmit={handleOrderSubmit}>
                            <input 
                                type="text" 
                                placeholder="Your Name" 
                                required 
                                style={styles.modalInput}
                            />
                            <input 
                                type="tel" 
                                placeholder="Contact Number" 
                                required 
                                style={styles.modalInput}
                            />
                            <input 
                                type="text" 
                                placeholder="Delivery Address" 
                                required 
                                style={styles.modalInput}
                            />
                            <button 
                                type="submit" 
                                style={styles.modalButton}
                                className="modal-button"
                            >
                                Place Order
                            </button>
                            <button 
                                type="button" 
                                onClick={closeModal} 
                                style={styles.modalCloseButton}
                                className="modal-close-button"
                            >
                                Close
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Home;