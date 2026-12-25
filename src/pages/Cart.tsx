import React from 'react';
import { productImageUrl, productImageError } from '../utils/api';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PlusIcon, MinusIcon, TrashIcon } from 'lucide-react';
const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice
  } = useCart();
  if (cartItems.length === 0) {
    return <div className="bg-dark min-h-screen py-12 text-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-8 text-gray-200">Your Cart</h1>
          <div className="bg-gray-800 rounded-lg shadow-md border border-gray-600 p-8 text-center">
            <div className="text-gray-400 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-200">Your cart is empty</h2>
            <p className="text-gray-400 mb-6">
              Looks like you haven't added any products to your cart yet.
            </p>
            <Link to="/products" className="bg-primary text-white px-6 py-3 rounded-md hover:bg-secondary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>;
  }
  return <div className="bg-dark min-h-screen py-12 text-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-200">Your Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg shadow-md border border-gray-600 overflow-hidden">
              <ul className="divide-y divide-gray-600">
                {cartItems.map(item => <li key={item.id} className="p-6 flex flex-col sm:flex-row">
                    <div className="flex-shrink-0 w-24 h-24 mb-4 sm:mb-0">
                      <img src={productImageUrl(item.image)} onError={productImageError} alt={item.name} className="w-full h-full object-cover rounded-md" />
                    </div>
                    <div className="flex-1 ml-0 sm:ml-6 flex flex-col justify-between">
                      <div className="flex justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-medium text-gray-200">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-sm text-gray-400">
                            Item #{item.id}
                          </p>
                        </div>
                        <p className="text-lg font-medium text-gray-200">
                          ₹{item.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center border border-gray-600 rounded-md">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-gray-400 hover:text-primary" aria-label="Decrease quantity">
                            <MinusIcon className="h-4 w-4" />
                          </button>
                          <span className="px-4 py-2 text-gray-200">
                            {item.quantity}
                          </span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-gray-400 hover:text-primary" aria-label="Increase quantity">
                            <PlusIcon className="h-4 w-4" />
                          </button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-300 flex items-center">
                          <TrashIcon className="h-5 w-5 mr-1" />
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>)}
              </ul>
              <div className="p-6 border-t border-gray-600">
                <Link to="/products" className="text-primary hover:text-secondary flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
                  </svg>
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg shadow-md border border-gray-600 p-6">
              <h2 className="text-lg font-medium text-gray-200 mb-4">
                Order Summary
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <p className="text-gray-400">Subtotal ({totalItems} items)</p>
                  <p className="text-gray-200">₹{totalPrice.toFixed(2)}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-400">Shipping</p>
                  <p className="text-gray-200">₹5.00</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-400">Tax</p>
                  <p className="text-gray-200">
                    ₹{(totalPrice * 0.1).toFixed(2)}
                  </p>
                </div>
                <div className="border-t border-gray-600 pt-4 flex justify-between">
                  <p className="text-lg font-medium text-gray-200">Total</p>
                  <p className="text-lg font-medium text-gray-200">
                    ₹{(totalPrice + 5 + totalPrice * 0.1).toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <Link to="/checkout" className="w-full bg-primary text-white py-3 px-4 rounded-md hover:bg-secondary flex items-center justify-center">
                  Proceed to Checkout
                </Link>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Secure Checkout
                  </div>
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Trusted Payment
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default Cart;