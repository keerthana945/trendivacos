import React from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon, FacebookIcon, TwitterIcon } from 'lucide-react';
const Footer = () => {
  return <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="mb-8 md:mb-0">
            <h2 className="text-2xl font-bold text-pink-500 mb-4">TRENDIVA</h2>
            <p className="text-gray-300 mb-4">
              Your premier destination for premium cosmetics and beauty
              services.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/trendivabeauty" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500">
                <InstagramIcon className="h-6 w-6" />
              </a>
              <a href="https://www.facebook.com/trendivabeauty" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500">
                <FacebookIcon className="h-6 w-6" />
              </a>
              <a href="https://twitter.com/trendivabeauty" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500">
                <TwitterIcon className="h-6 w-6" />
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-100">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-pink-500">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-pink-500">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-gray-400 hover:text-pink-500">
                  Parlour Booking
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-pink-500">
                  About Us
                </Link>
              </li>
            </ul>
          </div>
          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-100">
              Customer Service
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-pink-500">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-400 hover:text-pink-500">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-400 hover:text-pink-500">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-400 hover:text-pink-500">
                  Returns & Refunds
                </Link>
              </li>
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-100">
              Stay Updated
            </h3>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for exclusive offers and beauty tips.
            </p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input type="email" placeholder="Your email address" className="px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-800" />
              <button type="submit" className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Trendiva. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-pink-500">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-pink-500">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;