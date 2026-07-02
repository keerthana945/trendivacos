import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserIcon, ShoppingBagIcon, HeartIcon, MapPinIcon, CreditCardIcon, BellIcon, LogOutIcon } from 'lucide-react';
const UserProfile = () => {
  const {
    user,
    logout
  } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  // Simulated order history
  const orders = [{
    id: '12345',
    date: '2023-05-15',
    status: 'Delivered',
    total: 124.99,
    items: [{
      name: 'Radiance Foundation',
      quantity: 1,
      price: 39.99
    }, {
      name: 'Glow Serum',
      quantity: 1,
      price: 54.99
    }, {
      name: 'Velvet Lipstick',
      quantity: 1,
      price: 24.99
    }]
  }, {
    id: '12346',
    date: '2023-04-22',
    status: 'Delivered',
    total: 89.99,
    items: [{
      name: 'Volume Mascara',
      quantity: 1,
      price: 29.99
    }, {
      name: 'Matte Eyeshadow Palette',
      quantity: 1,
      price: 45.99
    }, {
      name: 'Waterproof Eyeliner',
      quantity: 1,
      price: 18.99
    }]
  }];
  // Simulated wishlist
  const wishlist = [{
    id: 1,
    name: 'Vitamin C Serum',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 2,
    name: 'Setting Powder',
    price: 36.99,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }];
  // Simulated addresses
  const addresses = [{
    id: 1,
    name: 'Home',
    line1: '123 Main Street',
    line2: 'Apt 4B',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    country: 'United States',
    isDefault: true
  }, {
    id: 2,
    name: 'Work',
    line1: '456 Business Ave',
    line2: 'Suite 200',
    city: 'New York',
    state: 'NY',
    zip: '10002',
    country: 'United States',
    isDefault: false
  }];
  // Simulated payment methods
  const paymentMethods = [{
    id: 1,
    type: 'Visa',
    last4: '4242',
    expiry: '05/25',
    isDefault: true
  }, {
    id: 2,
    type: 'Mastercard',
    last4: '8888',
    expiry: '12/24',
    isDefault: false
  }];
  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '555-123-4567'
  });
  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      value
    } = e.target;
    setProfileForm(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would update the user profile
    alert('Profile updated successfully!');
  };
  return <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">My Account</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="bg-pink-100 p-3 rounded-full">
                    <UserIcon className="h-6 w-6 text-pink-600" />
                  </div>
                  <div className="ml-3">
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-sm text-gray-500">{user?.email}</p>
                  </div>
                </div>
              </div>
              <nav className="p-2">
                <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center px-4 py-3 rounded-md ${activeTab === 'profile' ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50'}`}>
                  <UserIcon className="h-5 w-5 mr-3" />
                  <span>Profile</span>
                </button>
                <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center px-4 py-3 rounded-md ${activeTab === 'orders' ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50'}`}>
                  <ShoppingBagIcon className="h-5 w-5 mr-3" />
                  <span>Orders</span>
                </button>
                <button onClick={() => setActiveTab('wishlist')} className={`w-full flex items-center px-4 py-3 rounded-md ${activeTab === 'wishlist' ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50'}`}>
                  <HeartIcon className="h-5 w-5 mr-3" />
                  <span>Wishlist</span>
                </button>
                <button onClick={() => setActiveTab('addresses')} className={`w-full flex items-center px-4 py-3 rounded-md ${activeTab === 'addresses' ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50'}`}>
                  <MapPinIcon className="h-5 w-5 mr-3" />
                  <span>Addresses</span>
                </button>
                <button onClick={() => setActiveTab('payment')} className={`w-full flex items-center px-4 py-3 rounded-md ${activeTab === 'payment' ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50'}`}>
                  <CreditCardIcon className="h-5 w-5 mr-3" />
                  <span>Payment Methods</span>
                </button>
                <button onClick={() => setActiveTab('notifications')} className={`w-full flex items-center px-4 py-3 rounded-md ${activeTab === 'notifications' ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50'}`}>
                  <BellIcon className="h-5 w-5 mr-3" />
                  <span>Notifications</span>
                </button>
                <button onClick={logout} className="w-full flex items-center px-4 py-3 rounded-md text-red-600 hover:bg-red-50">
                  <LogOutIcon className="h-5 w-5 mr-3" />
                  <span>Logout</span>
                </button>
              </nav>
            </div>
          </div>
          {/* Main Content */}
          <div className="md:col-span-3">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Profile Tab */}
              {activeTab === 'profile' && <div className="p-6">
                  <h2 className="text-2xl font-semibold mb-6">My Profile</h2>
                  <form onSubmit={handleProfileSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                          Full Name
                        </label>
                        <input type="text" id="name" name="name" value={profileForm.name} onChange={handleProfileChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                          Email Address
                        </label>
                        <input type="email" id="email" name="email" value={profileForm.email} onChange={handleProfileChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number
                        </label>
                        <input type="tel" id="phone" name="phone" value={profileForm.phone} onChange={handleProfileChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                      </div>
                    </div>
                    <div className="mt-6">
                      <h3 className="text-lg font-medium mb-4">
                        Change Password
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="current-password" className="block text-sm font-medium text-gray-700 mb-1">
                            Current Password
                          </label>
                          <input type="password" id="current-password" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                        </div>
                        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 mb-1">
                              New Password
                            </label>
                            <input type="password" id="new-password" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                          </div>
                          <div>
                            <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-1">
                              Confirm New Password
                            </label>
                            <input type="password" id="confirm-password" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-8 flex justify-end">
                      <button type="submit" className="bg-pink-600 text-white px-6 py-2 rounded-md hover:bg-pink-700">
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>}
              {/* Orders Tab */}
              {activeTab === 'orders' && <div className="p-6">
                  <h2 className="text-2xl font-semibold mb-6">My Orders</h2>
                  {orders.length > 0 ? <div className="space-y-6">
                      {orders.map(order => <div key={order.id} className="border border-gray-200 rounded-lg overflow-hidden">
                          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                            <div className="flex flex-wrap justify-between items-center">
                              <div>
                                <p className="text-sm text-gray-500">
                                  Order ID: {order.id}
                                </p>
                                <p className="text-sm text-gray-500">
                                  Placed on:{' '}
                                  {new Date(order.date).toLocaleDateString()}
                                </p>
                              </div>
                              <div className="flex items-center">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                  {order.status}
                                </span>
                                <span className="ml-4 text-pink-600 text-sm font-medium cursor-pointer hover:text-pink-700">
                                  View Details
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="px-6 py-4">
                            <div className="flow-root">
                              <ul className="-my-6 divide-y divide-gray-200">
                                {order.items.map((item, idx) => <li key={idx} className="py-4 flex">
                                    <div className="flex-1 ml-4">
                                      <div className="flex justify-between">
                                        <div>
                                          <h4 className="text-sm font-medium text-gray-900">
                                            {item.name}
                                          </h4>
                                          <p className="mt-1 text-sm text-gray-500">
                                            Qty: {item.quantity}
                                          </p>
                                        </div>
                                        <p className="text-sm font-medium text-gray-900">
                                          ₹{item.price.toFixed(2)}
                                        </p>
                                      </div>
                                    </div>
                                  </li>)}
                              </ul>
                            </div>
                          </div>
                          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                            <div className="flex justify-between text-base font-medium text-gray-900">
                              <p>Total</p>
                              <p>₹{order.total.toFixed(2)}</p>
                            </div>
                          </div>
                        </div>)}
                    </div> : <div className="text-center py-12">
                      <ShoppingBagIcon className="h-12 w-12 text-gray-400 mx-auto" />
                      <h3 className="mt-2 text-lg font-medium text-gray-900">
                        No orders yet
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Start shopping to see your orders here.
                      </p>
                      <div className="mt-6">
                        <button className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700">
                          Browse Products
                        </button>
                      </div>
                    </div>}
                </div>}
              {/* Wishlist Tab */}
              {activeTab === 'wishlist' && <div className="p-6">
                  <h2 className="text-2xl font-semibold mb-6">My Wishlist</h2>
                  {wishlist.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {wishlist.map(item => <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden">
                          <div className="flex">
                            <div className="flex-shrink-0 w-24 h-24">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 p-4 flex flex-col justify-between">
                              <div>
                                <h3 className="text-sm font-medium text-gray-900">
                                  {item.name}
                                </h3>
                                <p className="mt-1 text-sm font-bold text-gray-900">
                                  ₹{item.price.toFixed(2)}
                                </p>
                              </div>
                              <div className="flex justify-between items-center">
                                <button className="text-pink-600 text-sm hover:text-pink-500">
                                  Add to Cart
                                </button>
                                <button className="text-gray-400 hover:text-gray-500">
                                  <TrashIcon className="h-5 w-5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>)}
                    </div> : <div className="text-center py-12">
                      <HeartIcon className="h-12 w-12 text-gray-400 mx-auto" />
                      <h3 className="mt-2 text-lg font-medium text-gray-900">
                        Your wishlist is empty
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Save items you love to your wishlist.
                      </p>
                      <div className="mt-6">
                        <button className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700">
                          Browse Products
                        </button>
                      </div>
                    </div>}
                </div>}
              {/* Addresses Tab */}
              {activeTab === 'addresses' && <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold">My Addresses</h2>
                    <button className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700">
                      Add New Address
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {addresses.map(address => <div key={address.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium">{address.name}</h3>
                          {address.isDefault && <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                              Default
                            </span>}
                        </div>
                        <div className="text-sm text-gray-500">
                          <p>{address.line1}</p>
                          {address.line2 && <p>{address.line2}</p>}
                          <p>
                            {address.city}, {address.state} {address.zip}
                          </p>
                          <p>{address.country}</p>
                        </div>
                        <div className="mt-4 flex justify-end space-x-2">
                          <button className="text-gray-600 hover:text-gray-800 text-sm">
                            Edit
                          </button>
                          <button className="text-red-600 hover:text-red-800 text-sm">
                            Delete
                          </button>
                          {!address.isDefault && <button className="text-pink-600 hover:text-pink-800 text-sm">
                              Set as Default
                            </button>}
                        </div>
                      </div>)}
                  </div>
                </div>}
              {/* Payment Methods Tab */}
              {activeTab === 'payment' && <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold">Payment Methods</h2>
                    <button className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700">
                      Add New Card
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {paymentMethods.map(method => <div key={method.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium">
                            {method.type} •••• {method.last4}
                          </h3>
                          {method.isDefault && <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                              Default
                            </span>}
                        </div>
                        <div className="text-sm text-gray-500">
                          <p>Expires: {method.expiry}</p>
                        </div>
                        <div className="mt-4 flex justify-end space-x-2">
                          <button className="text-red-600 hover:text-red-800 text-sm">
                            Delete
                          </button>
                          {!method.isDefault && <button className="text-pink-600 hover:text-pink-800 text-sm">
                              Set as Default
                            </button>}
                        </div>
                      </div>)}
                  </div>
                </div>}
              {/* Notifications Tab */}
              {activeTab === 'notifications' && <div className="p-6">
                  <h2 className="text-2xl font-semibold mb-6">
                    Notification Preferences
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Order Updates</h3>
                        <p className="text-sm text-gray-500">
                          Receive updates about your order status
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Promotional Emails</h3>
                        <p className="text-sm text-gray-500">
                          Receive emails about sales and special offers
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Product Updates</h3>
                        <p className="text-sm text-gray-500">
                          Receive updates about new products and restocks
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">SMS Notifications</h3>
                        <p className="text-sm text-gray-500">
                          Receive order updates via text message
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
                      </label>
                    </div>
                  </div>
                  <div className="mt-8 flex justify-end">
                    <button className="bg-pink-600 text-white px-6 py-2 rounded-md hover:bg-pink-700">
                      Save Preferences
                    </button>
                  </div>
                </div>}
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default UserProfile;