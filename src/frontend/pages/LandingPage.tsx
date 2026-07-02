import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="px-8 py-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Trendiva</h1>
            <p className="text-gray-600">Your beauty destination awaits</p>
          </div>

          <div className="space-y-4">
            <Link
              to="/login"
              className="w-full bg-rose-400 text-white py-3 px-4 rounded-lg font-medium hover:bg-rose-500 transition-colors duration-200 flex items-center justify-center"
            >
              Login as User
            </Link>

            <Link
              to="/admin-login"
              className="w-full bg-gray-800 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-900 transition-colors duration-200 flex items-center justify-center"
            >
              Login as Admin
            </Link>

            <Link
              to="/register"
              className="w-full bg-white text-rose-400 py-3 px-4 rounded-lg font-medium border-2 border-rose-400 hover:bg-rose-50 transition-colors duration-200 flex items-center justify-center"
            >
              Create New Account
            </Link>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Discover premium cosmetics and beauty services
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
