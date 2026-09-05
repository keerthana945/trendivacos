import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import Products from './pages/Products';
import ParlourBooking from './pages/ParlourBooking';
import AboutUs from './pages/AboutUs';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import Register from './pages/Register';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import UserProfile from './pages/UserProfile';
import ProductDetail from './pages/ProductDetail';
import ContactUs from './pages/ContactUs';
import FAQs from './pages/FAQs';
import ShippingPolicy from './pages/ShippingPolicy';
import ReturnsRefunds from './pages/ReturnsRefunds';
import Admin from './pages/Admin';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { WishlistProvider } from '../context/WishlistContext';

export function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                  <Route path="/landing" element={<LandingPage />} />
                  <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                  <Route path="/dashboard" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                  <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
                  <Route path="/products/:id" element={<ProtectedRoute><ProductDetail /></ProtectedRoute>} />
                  <Route path="/booking" element={<ProtectedRoute><ParlourBooking /></ProtectedRoute>} />
                  <Route path="/about" element={<ProtectedRoute><AboutUs /></ProtectedRoute>} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/admin-login" element={<AdminLogin />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                  <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
                  <Route path="/admin" element={<ProtectedRoute adminOnly={true}><Admin /></ProtectedRoute>} />
                  <Route path="/contact" element={<ProtectedRoute><ContactUs /></ProtectedRoute>} />
                  <Route path="/faq" element={<ProtectedRoute><FAQs /></ProtectedRoute>} />
                  <Route path="/shipping" element={<ProtectedRoute><ShippingPolicy /></ProtectedRoute>} />
                  <Route path="/returns" element={<ProtectedRoute><ReturnsRefunds /></ProtectedRoute>} />
                </Routes>
              </main>
              <Footer />
            </div>
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
