import React from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon, FacebookIcon, TwitterIcon, CrownIcon, SparklesIcon } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-luxury-black text-luxury-cream border-t-2 border-luxury-gold relative overflow-hidden">
      {/* Luxury background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-luxury-gold rounded-full"></div>
        <div className="absolute top-20 right-20 w-24 h-24 border border-luxury-gold rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 border border-luxury-gold rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="mb-8 md:mb-0">
            <div className="flex items-center mb-6">
              <CrownIcon className="h-10 w-10 text-luxury-gold mr-3" />
              <h2 className="text-3xl font-luxury font-bold bg-gold-gradient bg-clip-text text-transparent">
                TRENDIVA
              </h2>
            </div>
            <p className="text-luxury-cream/80 mb-6 leading-relaxed font-medium">
              Your premier destination for premium cosmetics and beauty services.
              Experience luxury that transforms.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-luxury-silver hover:text-luxury-gold transition-all duration-300 hover:scale-110 p-2 rounded-full hover:bg-luxury-gold/10"
              >
                <InstagramIcon className="h-6 w-6" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-luxury-silver hover:text-luxury-gold transition-all duration-300 hover:scale-110 p-2 rounded-full hover:bg-luxury-gold/10"
              >
                <FacebookIcon className="h-6 w-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-luxury-silver hover:text-luxury-gold transition-all duration-300 hover:scale-110 p-2 rounded-full hover:bg-luxury-gold/10"
              >
                <TwitterIcon className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-luxury font-bold mb-6 text-luxury-gold flex items-center">
              <SparklesIcon className="h-5 w-5 mr-2" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-luxury-cream/70 hover:text-luxury-gold transition-all duration-300 hover:translate-x-2 inline-block font-medium"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-luxury-cream/70 hover:text-luxury-gold transition-all duration-300 hover:translate-x-2 inline-block font-medium"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/booking"
                  className="text-luxury-cream/70 hover:text-luxury-gold transition-all duration-300 hover:translate-x-2 inline-block font-medium"
                >
                  Parlour Booking
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-luxury-cream/70 hover:text-luxury-gold transition-all duration-300 hover:translate-x-2 inline-block font-medium"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-xl font-luxury font-bold mb-6 text-luxury-gold flex items-center">
              <CrownIcon className="h-5 w-5 mr-2" />
              Customer Service
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/contact"
                  className="text-luxury-cream/70 hover:text-luxury-gold transition-all duration-300 hover:translate-x-2 inline-block font-medium"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-luxury-cream/70 hover:text-luxury-gold transition-all duration-300 hover:translate-x-2 inline-block font-medium"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping"
                  className="text-luxury-cream/70 hover:text-luxury-gold transition-all duration-300 hover:translate-x-2 inline-block font-medium"
                >
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/returns"
                  className="text-luxury-cream/70 hover:text-luxury-gold transition-all duration-300 hover:translate-x-2 inline-block font-medium"
                >
                  Returns & Refunds
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-luxury font-bold mb-6 text-luxury-gold flex items-center">
              <SparklesIcon className="h-5 w-5 mr-2" />
              Stay Updated
            </h3>
            <p className="text-luxury-cream/80 mb-6 leading-relaxed font-medium">
              Subscribe to our newsletter for exclusive offers and beauty tips.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold bg-luxury-black-light text-luxury-cream border-2 border-luxury-gold/30 focus:border-luxury-gold transition-all duration-300 font-medium"
              />
              <button
                type="submit"
                className="bg-gold-gradient text-luxury-black px-6 py-3 rounded-lg font-bold hover:shadow-gold transition-all duration-300 hover:scale-105 border-2 border-luxury-gold hover:border-luxury-gold-light whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t-2 border-luxury-gold/30 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-luxury-cream/60 font-medium">
            © {new Date().getFullYear()} Trendiva. All rights reserved.
          </p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <Link
              to="/privacy"
              className="text-luxury-cream/60 hover:text-luxury-gold transition-all duration-300 font-medium hover:scale-105"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-luxury-cream/60 hover:text-luxury-gold transition-all duration-300 font-medium hover:scale-105"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;