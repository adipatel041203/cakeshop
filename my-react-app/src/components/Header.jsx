import { useState, useEffect } from 'react';
import Logo from '../assets/Logo_2.png';
import { useNavigate } from 'react-router-dom';

function Header() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is logged in
        const userData = localStorage.getItem('user');
        const authToken = localStorage.getItem('authToken');
        if (userData && authToken) {
            setUser(JSON.parse(userData));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('authToken'); // Remove token too
        setUser(null);
        navigate('/');
        window.location.reload();
    };

    const handleNavigation = (item) => {
        switch(item) {
            case 'Home':
                navigate('/');
                break;
            case 'Log In':
                navigate('/login');
                break;
            case 'Sign Up':
                navigate('/register');
                break;
            case 'Cakes':
                navigate('/cakes');
                break;
            case 'About Us':
                navigate('/about');
                break;
            case 'My Orders':
                navigate('/my-orders');
                break;
            default:
                break;
        }
    };

    const headerStyle = {
        background: "#FFF9F4",
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        zIndex: "1000",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        padding: "10px 0"
    };

    const mainContentStyle = {
        marginTop: "100px"
    };

    const menus = {
        display: "inline-block",
        marginRight: "40px",
        cursor: "pointer",
        fontWeight: "400",
        fontSize: "18px",
        position: "relative",
        color: "#8D6E63" 
    };

    const authButtonStyle = {
        background: "#8D6E63",
        color: "#FFFFFF",
        border: "none",
        padding: "10px 20px",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "500",
        transition: "all 0.3s ease",
        marginLeft: "10px"
    };

    const authButtonHoverStyle = {
        background: "#3E2723",
        transform: "translateY(-2px)"
    };

    // Dynamic menu items based on authentication status
    const getMenuItems = () => {
        if (user) {
            return ["Home", "Cakes", "My Orders", "About Us"];
        } else {
            return ["Home", "Cakes", "About Us"];
        }
    };

    return (
        <>
            {/* Fixed Header */}
            <div className="container-fluid mb-5" style={headerStyle}>
                <div className="row align-items-center">
                    <div className="col-2" style={{ justifyContent: "center", alignItems: "center", display: "flex" }}>
                        <img src={Logo} style={{ width: "80px", height: "auto", background: "#FFF9F4", borderRadius: "100%" }} alt="Logo" />
                    </div>
                    
                    <div className="col-8">
                        <ul style={{ listStyle: "none", padding: "0", margin: "0", justifyContent: "center", alignItems: "center", display: "flex" }}>
                            {getMenuItems().map((item, index) => (
                                <li 
                                    key={index} 
                                    style={menus} 
                                    className='menus'
                                    onClick={() => handleNavigation(item)}
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <style>
                            {`
                                .menus {
                                    transition: all 0.3s ease-in-out;
                                }
                                .menus:hover {
                                    color: #3E2723;     
                                }
                                .menus::before {
                                    position: absolute;
                                    content: "";
                                    left: 50%;
                                    bottom: 0;
                                    display: block;
                                    background-color: #3E2723;
                                    width: 0;
                                    height: 2px;
                                    transition: all 0.3s ease-in-out;
                                }
                                .menus:hover::before {
                                    width: 100%;
                                    left: 0;
                                }
                                .auth-button:hover {
                                    background: #3E2723 !important;
                                    transform: translateY(-2px);
                                }
                            `}
                        </style>
                    </div>
                    
                    <div className="col-2" style={{ justifyContent: "center", alignItems: "center", display: "flex", gap: "15px" }}>
                        {user ? (
                            // Display when user is logged in
                            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                                <span style={{ color: "#8D6E63", fontSize: "16px", fontWeight: "500" }}>
                                    Welcome, {user.name}
                                </span>
                                <button 
                                    onClick={handleLogout}
                                    style={authButtonStyle}
                                    className="auth-button"
                                    onMouseOver={(e) => {
                                        e.target.style.background = authButtonHoverStyle.background;
                                        e.target.style.transform = authButtonHoverStyle.transform;
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.background = authButtonStyle.background;
                                        e.target.style.transform = "none";
                                    }}
                                >
                                    Log Out
                                </button>
                            </div>
                        ) : (
                            // Display when user is not logged in
                            <div style={{ display: "flex", gap: "10px" }}>
                                <button 
                                    onClick={() => handleNavigation('Log In')}
                                    style={authButtonStyle}
                                    className="auth-button"
                                    onMouseOver={(e) => {
                                        e.target.style.background = authButtonHoverStyle.background;
                                        e.target.style.transform = authButtonHoverStyle.transform;
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.background = authButtonStyle.background;
                                        e.target.style.transform = "none";
                                    }}
                                >
                                    Log In
                                </button>
                                <button 
                                    onClick={() => handleNavigation('Sign Up')}
                                    style={{
                                        ...authButtonStyle,
                                        background: "transparent",
                                        color: "#8D6E63",
                                        border: "2px solid #8D6E63"
                                    }}
                                    className="auth-button"
                                    onMouseOver={(e) => {
                                        e.target.style.background = "#8D6E63";
                                        e.target.style.color = "#FFFFFF";
                                        e.target.style.transform = "translateY(-2px)";
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.background = "transparent";
                                        e.target.style.color = "#8D6E63";
                                        e.target.style.transform = "none";
                                    }}
                                >
                                    Sign Up
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* This div pushes the content down so it doesn't hide behind the fixed header */}
            <div style={mainContentStyle}></div>
        </>
    );
}

export default Header;