import Header from './Header';
import Footer from './Footer';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  
  // Check if current route is an admin route
  const isAdminRoute = location.pathname.startsWith('/admin');
  
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Show Header only for non-admin routes */}
      {!isAdminRoute && <Header />}
      
      {/* Main Content */}
      <main style={{ flex: '1' }}>
        {children}
      </main>
      
      {/* Show Footer only for non-admin routes */}
      {!isAdminRoute && <Footer />}
    </div>
  );
};

export default Layout;  