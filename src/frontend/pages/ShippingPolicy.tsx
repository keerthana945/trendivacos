import React from 'react';
import { TruckIcon, ClockIcon, MapPinIcon, ShieldIcon } from 'lucide-react';

const ShippingPolicy = () => {
  return (
    <div className="bg-dark min-h-screen py-12 text-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-200 mb-4">Shipping Policy</h1>
          <p className="text-xl text-gray-400">
            Learn about our shipping options, costs, and delivery times.
          </p>
        </div>

        <div className="space-y-8">
          {/* Shipping Options */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-md border border-gray-600">
            <div className="flex items-center mb-6">
              <TruckIcon className="h-8 w-8 text-primary mr-3" />
              <h2 className="text-2xl font-bold text-gray-200">Shipping Options</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-gray-600 rounded-lg p-6 bg-gray-700">
                <h3 className="text-lg font-semibold text-gray-200 mb-2">Standard Shipping</h3>
                <p className="text-gray-400 mb-3">3-5 business days</p>
                <p className="text-2xl font-bold text-primary">₹5,990</p>
                <p className="text-sm text-gray-500 mt-2">Free on orders over ₹50,000</p>
              </div>

              <div className="border border-gray-600 rounded-lg p-6 bg-gray-700">
                <h3 className="text-lg font-semibold text-gray-200 mb-2">Express Shipping</h3>
                <p className="text-gray-400 mb-3">1-2 business days</p>
                <p className="text-2xl font-bold text-primary">₹12,990</p>
                <p className="text-sm text-gray-500 mt-2">Free on orders over ₹1,00,000</p>
              </div>
            </div>
          </div>

          {/* Delivery Times */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-md border border-gray-600">
            <div className="flex items-center mb-6">
              <ClockIcon className="h-8 w-8 text-primary mr-3" />
              <h2 className="text-2xl font-bold text-gray-200">Delivery Times</h2>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-600">
                <span className="font-medium text-gray-200">India</span>
                <span className="text-gray-400">3-5 business days</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-600">
                <span className="font-medium text-gray-200">United States</span>
                <span className="text-gray-400">3-5 business days</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-600">
                <span className="font-medium text-gray-200">Canada</span>
                <span className="text-gray-400">5-7 business days</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-600">
                <span className="font-medium text-gray-200">United Kingdom</span>
                <span className="text-gray-400">7-10 business days</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-600">
                <span className="font-medium text-gray-200">Australia</span>
                <span className="text-gray-400">10-14 business days</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="font-medium text-gray-200">Other International</span>
                <span className="text-gray-400">10-21 business days</span>
              </div>
            </div>
          </div>

          {/* Shipping Restrictions */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-md border border-gray-600">
            <div className="flex items-center mb-6">
              <MapPinIcon className="h-8 w-8 text-primary mr-3" />
              <h2 className="text-2xl font-bold text-gray-200">Shipping Restrictions</h2>
            </div>

            <div className="space-y-4">
              <p className="text-gray-400">
                We currently ship to most countries worldwide. However, some products may be restricted
                in certain countries due to local regulations.
              </p>

              <div className="bg-gray-700 border border-gray-600 rounded-lg p-4">
                <h3 className="font-semibold text-gray-200 mb-2">Important Notes:</h3>
                <ul className="list-disc list-inside text-gray-400 space-y-1">
                  <li>International orders may be subject to customs duties and taxes</li>
                  <li>Additional fees may apply for remote or international locations</li>
                  <li>Some products cannot be shipped to certain countries</li>
                  <li>Holiday periods may affect delivery times</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Order Tracking */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-md border border-gray-600">
            <div className="flex items-center mb-6">
              <ShieldIcon className="h-8 w-8 text-primary mr-3" />
              <h2 className="text-2xl font-bold text-gray-200">Order Tracking</h2>
            </div>

            <div className="space-y-4">
              <p className="text-gray-400">
                Once your order ships, you'll receive a tracking number via email. You can use this
                number to track your package on our website or the carrier's website.
              </p>

              <div className="bg-gray-700 border border-gray-600 rounded-lg p-4">
                <h3 className="font-semibold text-gray-200 mb-2">Tracking Your Order:</h3>
                <ol className="list-decimal list-inside text-gray-400 space-y-1">
                  <li>Log into your account</li>
                  <li>Go to "Order History"</li>
                  <li>Click on your order to view tracking information</li>
                  <li>Use the tracking number to monitor delivery status</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gray-800 border border-gray-600 rounded-lg p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-200 mb-2">Need Help with Shipping?</h2>
            <p className="text-gray-400 mb-4">
              Have questions about shipping costs or delivery times? Our customer service team is here to help.
            </p>
            <div className="space-y-2">
              <p className="text-gray-300">Email: shipping@trendiva.com</p>
              <p className="text-gray-300">Phone: +91 9876543210</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;
