import { useNavigate } from 'react-router-dom';
import Logo from '../assets/Logo_2.png';

function Footer() {
    const navigate = useNavigate();

    const handleNavigation = (path) => {
        navigate(path);
    };

    const footerStyle = {
        background: "#FFF9F4", // Same as header
        borderTop: "1px solid #e0e0e0",
        padding: "30px 0",
        marginTop: "auto", // Push to bottom
        position: "relative",
        bottom: "0",
        width: "100%"
    };

    const containerStyle = {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 20px"
    };

    const contentStyle = {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        flexWrap: "wrap",
        gap: "40px"
    };

    const brandSectionStyle = {
        flex: "1",
        minWidth: "250px"
    };

    const linksSectionStyle = {
        flex: "1",
        minWidth: "200px"
    };

    const contactSectionStyle = {
        flex: "1",
        minWidth: "200px"
    };

    const headingStyle = {
        color: "#3E2723", // Dark brown to match header hover
        fontSize: "18px",
        fontWeight: "600",
        marginBottom: "15px",
        fontFamily: "inherit"
    };

    const listStyle = {
        listStyle: "none",
        padding: "0",
        margin: "0"
    };

    const listItemStyle = {
        marginBottom: "8px"
    };

    const linkStyle = {
        color: "#8D6E63", // Same as header text color
        textDecoration: "none",
        fontSize: "16px",
        transition: "all 0.3s ease-in-out",
        cursor: "pointer",
        position: "relative",
        paddingBottom: "2px"
    };

    const contactInfoStyle = {
        color: "#8D6E63", // Same as header text color
        fontSize: "16px",
        marginBottom: "8px"
    };

    // Hover effect similar to header
    const hoverStyle = `
        .footer-link:hover {
            color: #3E2723;
        }
        .footer-link::before {
            position: absolute;
            content: "";
            left: 50%;
            bottom: 0;
            display: block;
            background-color: #3E2723;
            width: 0;
            height: 1px;
            transition: all 0.3s ease-in-out;
        }
        .footer-link:hover::before {
            width: 100%;
            left: 0;
        }
    `;

    return (
        <footer style={footerStyle}>
            <div style={containerStyle}>
                <div style={contentStyle}>
                    <div style={brandSectionStyle}>
                        <img 
                            src={Logo} 
                            style={{ 
                                width: "100px", 
                                height: "auto", 
                                background: "#FFF9F4", 
                                borderRadius: "100%",
                                marginBottom: "15px"
                            }} 
                            alt="Wishk & Wish Logo" 
                        />
                        <p style={{ color: "#8D6E63", fontSize: "14px" }}>
                            Creating sweet moments and delicious memories with our custom cakes.
                        </p>
                    </div>
                    
                    <div style={linksSectionStyle}>
                        <h3 style={headingStyle}>Quick Links</h3>
                        <ul style={listStyle}>
                            <li style={listItemStyle}>
                                <a 
                                    className="footer-link"
                                    style={linkStyle}
                                    onClick={() => handleNavigation('/')}
                                >
                                    Home
                                </a>
                            </li>
                            <li style={listItemStyle}>
                                <a 
                                    className="footer-link"
                                    style={linkStyle}
                                    onClick={() => handleNavigation('/cakes')}
                                >
                                    Cakes
                                </a>
                            </li>
                            <li style={listItemStyle}>
                                <a 
                                    className="footer-link"
                                    style={linkStyle}
                                    onClick={() => handleNavigation('/about')}
                                >
                                    About Us
                                </a>
                            </li>
                            <li style={listItemStyle}>
                                <a 
                                    className="footer-link"
                                    style={linkStyle}
                                    onClick={() => handleNavigation('/my-orders')}
                                >
                                    My Orders
                                </a>
                            </li>
                        </ul>
                    </div>
                    
                    <div style={contactSectionStyle}>
                        <h3 style={headingStyle}>Contact Info</h3>
                        <p style={contactInfoStyle}>
                            <i className="fas fa-envelope" style={{ marginRight: "8px" }}></i>
                            work4aditya12@gmail.com
                        </p>
                        <p style={contactInfoStyle}>
                            <i className="fas fa-phone" style={{ marginRight: "8px" }}></i>
                            +91 9054506138
                        </p>
                        <p style={contactInfoStyle}>
                            <i className="fas fa-map-marker-alt" style={{ marginRight: "8px" }}></i>
                            Gujarat, India
                        </p>
                    </div>
                </div>
                
                {/* Copyright Section */}
                <div style={{ 
                    textAlign: "center", 
                    marginTop: "30px", 
                    paddingTop: "20px", 
                    borderTop: "1px solid #e0e0e0",
                    color: "#8D6E63",
                    fontSize: "14px"
                }}>
                    <p>&copy; 2024 Wishk & Wish Cakes. All rights reserved.</p>
                </div>
            </div>

            <style>
                {hoverStyle}
            </style>
        </footer>
    );
}

export default Footer;