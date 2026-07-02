import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { ShoppingCartIcon, UserIcon, MenuIcon, XIcon, CrownIcon, ShieldIcon } from 'lucide-react';
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {
    isAuthenticated,
    logout,
    user
  } = useAuth();
  const {
    cartItems
  } = useCart();
  return <nav className="bg-luxury-black/95 backdrop-blur-md shadow-luxury-lg border-b-2 border-luxury-gold sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center group">
                <CrownIcon className="h-8 w-8 text-luxury-gold mr-3 group-hover:animate-luxury-pulse" />
                <span className="text-3xl font-luxury font-bold bg-gold-gradient bg-clip-text text-transparent">
                  TRENDIVA
                </span>
              </Link>
            </div>
          {/* Desktop menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link
              to="/"
              className="text-luxury-cream hover:text-luxury-gold px-4 py-2 font-medium font-heading text-lg transition-all duration-300 hover:scale-105 relative group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-luxury-gold transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              to="/products"
              className="text-luxury-cream hover:text-luxury-gold px-4 py-2 font-medium font-heading text-lg transition-all duration-300 hover:scale-105 relative group"
            >
              Products
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-luxury-gold transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              to="/booking"
              className="text-luxury-cream hover:text-luxury-gold px-4 py-2 font-medium font-heading text-lg transition-all duration-300 hover:scale-105 relative group"
            >
              Parlour Booking
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-luxury-gold transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              to="/about"
              className="text-luxury-cream hover:text-luxury-gold px-4 py-2 font-medium font-heading text-lg transition-all duration-300 hover:scale-105 relative group"
            >
              About Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-luxury-gold transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/cart"
              className="text-luxury-cream hover:text-luxury-gold p-3 relative transition-all duration-300 hover:scale-110"
            >
              <ShoppingCartIcon className="h-7 w-7" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-luxury-gold text-luxury-black rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold shadow-gold animate-luxury-pulse">
                  {cartItems.length}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="ml-4 relative group">
                <Link
                  to="/profile"
                  className="text-luxury-cream hover:text-luxury-gold p-3 transition-all duration-300 hover:scale-110 flex items-center"
                >
                  <UserIcon className="h-7 w-7" />
                  {user?.isAdmin && (
                    <ShieldIcon className="h-4 w-4 ml-1 text-luxury-gold" />
                  )}
                </Link>
                <div className="absolute right-0 w-56 mt-3 py-3 bg-luxury-black-light rounded-xl shadow-luxury-lg hidden group-hover:block z-10 border-2 border-luxury-gold/30 backdrop-blur-md">
                  <Link
                    to="/profile"
                    className="block px-4 py-3 text-sm text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-medium"
                  >
                    Profile
                  </Link>
                  {user?.isAdmin && (
                    <Link
                      to="/admin"
                      className="block px-4 py-3 text-sm text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-medium flex items-center"
                    >
                      <ShieldIcon className="h-4 w-4 mr-2" />
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-3 text-sm text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-medium"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="ml-4 flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-luxury-cream hover:text-luxury-gold px-4 py-2 font-medium font-heading text-lg transition-all duration-300 hover:scale-105"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gold-gradient text-luxury-black px-6 py-3 rounded-lg font-bold hover:shadow-gold transition-all duration-300 hover:scale-105 border-2 border-luxury-gold hover:border-luxury-gold-light"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Link
              to="/cart"
              className="text-luxury-cream hover:text-luxury-gold p-2 relative mr-3 transition-all duration-300"
            >
              <ShoppingCartIcon className="h-6 w-6" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-luxury-gold text-luxury-black rounded-full h-5 w-5 flex items-center justify-center text-xs font-bold shadow-gold">
                  {cartItems.length}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-3 rounded-lg text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 focus:outline-none transition-all duration-300 border border-luxury-gold/30"
            >
              {isMenuOpen ? <XIcon className="block h-6 w-6" /> : <MenuIcon className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-luxury-black-light/95 backdrop-blur-md border-t-2 border-luxury-gold/30">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <Link
              to="/"
              className="block px-4 py-3 rounded-lg text-base font-medium text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-heading"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="block px-4 py-3 rounded-lg text-base font-medium text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-heading"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              to="/booking"
              className="block px-4 py-3 rounded-lg text-base font-medium text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-heading"
              onClick={() => setIsMenuOpen(false)}
            >
              Parlour Booking
            </Link>
            <Link
              to="/about"
              className="block px-4 py-3 rounded-lg text-base font-medium text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-heading"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="block px-4 py-3 rounded-lg text-base font-medium text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-heading"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-heading"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-3 rounded-lg text-base font-medium text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-heading"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-3 rounded-lg text-base font-medium text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 font-heading"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>;
};
export default Navbar;