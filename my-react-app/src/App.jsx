import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CakeCard from './components/CakeCard';
import OrderForm from './components/OrderForm';
import MyOrders from './components/MyOrder';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AboutUs from './components/AboutUs';
import Layout from './components/Layout';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';


function App() {
  return (
    <Router>
      <div className="App">
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cakes" element={<CakeCard />} />
            <Route path="/order/:cakeId" element={<OrderForm />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/admindashboard" element={<AdminDashboard />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  );
}

export default App;