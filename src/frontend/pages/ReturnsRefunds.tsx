import React from 'react';
import { RefreshCwIcon, CreditCardIcon, PackageIcon, AlertCircleIcon } from 'lucide-react';

const ReturnsRefunds = () => {
  return (
    <div className="bg-dark min-h-screen py-12 text-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-200 mb-4">Returns & Refunds</h1>
          <p className="text-xl text-gray-400">
            Learn about our return policy and how to process refunds.
          </p>
        </div>

        <div className="space-y-8">
          {/* Return Policy Overview */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-md border border-gray-600">
            <div className="flex items-center mb-6">
              <RefreshCwIcon className="h-8 w-8 text-primary mr-3" />
              <h2 className="text-2xl font-bold text-gray-200">Return Policy</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="bg-gray-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 border border-gray-600">
                  <span className="text-2xl font-bold text-primary">30</span>
                </div>
                <h3 className="font-semibold text-gray-200 mb-2">Days to Return</h3>
                <p className="text-gray-400">Return unused items within 30 days of delivery</p>
              </div>

              <div className="text-center">
                <div className="bg-gray-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 border border-gray-600">
                  <PackageIcon className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="font-semibold text-gray-200 mb-2">Original Packaging</h3>
                <p className="text-gray-400">Items must be in original, unopened packaging</p>
              </div>

              <div className="text-center">
                <div className="bg-gray-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 border border-gray-600">
                  <CreditCardIcon className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="font-semibold text-gray-200 mb-2">Full Refund</h3>
                <p className="text-gray-400">Receive full refund to original payment method</p>
              </div>
            </div>

            <div className="bg-gray-700 rounded-lg p-6 border border-gray-600">
              <h3 className="font-semibold text-gray-200 mb-3">Eligible Items:</h3>
              <ul className="list-disc list-inside text-gray-400 space-y-1">
                <li>Unopened and unused cosmetic products</li>
                <li>Items in original packaging with all seals intact</li>
                <li>Products purchased directly from Trendiva</li>
                <li>Items not marked as final sale</li>
              </ul>
            </div>
          </div>

          {/* Non-Returnable Items */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-md border border-gray-600">
            <div className="flex items-center mb-6">
              <AlertCircleIcon className="h-8 w-8 text-red-400 mr-3" />
              <h2 className="text-2xl font-bold text-gray-200">Non-Returnable Items</h2>
            </div>

            <div className="bg-gray-700 border border-gray-600 rounded-lg p-6">
              <p className="text-red-300 font-medium mb-3">The following items cannot be returned:</p>
              <ul className="list-disc list-inside text-red-300 space-y-1">
                <li>Opened or used cosmetic products</li>
                <li>Items without original packaging</li>
                <li>Custom or personalized products</li>
                <li>Gift cards and digital products</li>
                <li>Items damaged due to misuse</li>
                <li>Products from clearance or final sale</li>
              </ul>
            </div>
          </div>

          {/* How to Return */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-md border border-gray-600">
            <h2 className="text-2xl font-bold text-gray-200 mb-6">How to Return an Item</h2>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-gray-700 rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 border border-gray-600">
                  <span className="text-primary font-semibold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-200 mb-2">Contact Customer Service</h3>
                  <p className="text-gray-400">Email us at returns@trendiva.com or call +1 (555) 123-4567 with your order number.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-gray-700 rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 border border-gray-600">
                  <span className="text-primary font-semibold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-200 mb-2">Receive Return Authorization</h3>
                  <p className="text-gray-400">We'll provide a return authorization number and shipping label.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-gray-700 rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 border border-gray-600">
                  <span className="text-primary font-semibold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-200 mb-2">Package Your Return</h3>
                  <p className="text-gray-400">Pack the item securely in its original packaging. Include the return authorization number.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-gray-700 rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 border border-gray-600">
                  <span className="text-primary font-semibold">4</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-200 mb-2">Ship the Package</h3>
                  <p className="text-gray-400">Use the provided shipping label and drop off at any authorized carrier location.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Refund Process */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-md border border-gray-600">
            <h2 className="text-2xl font-bold text-gray-200 mb-6">Refund Process</h2>

            <div className="space-y-4">
              <div className="border-l-4 border-green-400 pl-4">
                <h3 className="font-semibold text-gray-200 mb-2">Processing Time</h3>
                <p className="text-gray-400">Refunds are processed within 3-5 business days after we receive your return.</p>
              </div>

              <div className="border-l-4 border-blue-400 pl-4">
                <h3 className="font-semibold text-gray-200 mb-2">Refund Method</h3>
                <p className="text-gray-400">Refunds are issued to the original payment method. Credit card refunds may take 3-5 business days to appear on your statement.</p>
              </div>

              <div className="border-l-4 border-purple-400 pl-4">
                <h3 className="font-semibold text-gray-200 mb-2">Shipping Costs</h3>
                <p className="text-gray-400">Return shipping costs are the customer's responsibility unless the item was damaged or incorrect.</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gray-800 border border-gray-600 rounded-lg p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-200 mb-2">Need Help with a Return?</h2>
            <p className="text-gray-400 mb-4">
              Our customer service team is here to assist you with any return or refund questions.
            </p>
            <div className="space-y-2">
              <p className="text-gray-300">Email: returns@trendiva.com</p>
              <p className="text-gray-300">Phone: +1 (555) 123-4567</p>
              <p className="text-gray-300">Hours: Mon-Fri 9AM-6PM EST</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnsRefunds;
