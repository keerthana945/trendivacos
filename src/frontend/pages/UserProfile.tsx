import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { UserIcon, ShoppingBagIcon, CalendarIcon, MapPinIcon, CreditCardIcon, LogOutIcon, ShieldIcon } from 'lucide-react';
import { apiUrl } from '../../utils/api';

interface Booking {
  _id: string;
  service: {
    name: string;
    price: number;
    duration: string;
  };
  date: string;
  time: string;
  status: string;
  contactInfo: {
    name: string;
    email: string;
    phone: string;
  };
}

interface CustomerOrder {
  _id: string;
  orderItems: { _id?: string; name: string; price: number; quantity: number }[];
  itemsPrice: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
  paymentMethod: string;
  isPaid: boolean;
  status: string;
  createdAt: string;
}

const formatPrice = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

const UserProfile = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState('');
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') === 'orders' ? 'orders' : 'bookings');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchBookings();
    fetchOrders();
  }, [navigate]);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(apiUrl('/api/bookings'), {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setBookings(data);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    setOrdersLoading(true);
    setOrdersError('');
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Please sign in again to view your orders.');
      const response = await fetch(apiUrl('/api/orders/mine'), {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.status === 401) throw new Error('Please sign in again to view your orders.');
      if (!response.ok) throw new Error('Could not load your orders. Please try again.');
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Could not load your orders. Please try again.');
      setOrders(data);
    } catch (error) {
      setOrdersError(error instanceof Error ? error.message : 'Could not load your orders.');
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (loading && activeTab === 'bookings') {
    return (
      <div className="min-h-screen bg-luxury-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-luxury-gold border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-black py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="bg-luxury-black-light rounded-2xl p-8 mb-8 border-2 border-luxury-gold/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-luxury-gold rounded-full flex items-center justify-center">
                <UserIcon className="h-10 w-10 text-luxury-black" />
              </div>
              <div>
                <h1 className="text-3xl font-luxury font-bold text-luxury-gold mb-2">
                  Welcome back, {user.name || 'User'}
                  {user.isAdmin && (
                    <span className="ml-3 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-luxury-gold text-luxury-black">
                      <ShieldIcon className="h-4 w-4 mr-1" />
                      Admin
                    </span>
                  )}
                </h1>
                <p className="text-luxury-cream/70">{user.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-300"
            >
              <LogOutIcon className="h-5 w-5 mr-2" />
              Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-luxury-black-light rounded-xl p-1 border-2 border-luxury-gold/20">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'bookings'
                ? 'bg-luxury-gold text-luxury-black shadow-gold'
                : 'text-luxury-cream hover:bg-luxury-gold/10'
            }`}
          >
            <CalendarIcon className="h-5 w-5 inline mr-2" />
            My Bookings
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'orders'
                ? 'bg-luxury-gold text-luxury-black shadow-gold'
                : 'text-luxury-cream hover:bg-luxury-gold/10'
            }`}
          >
            <ShoppingBagIcon className="h-5 w-5 inline mr-2" />
            My Orders
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'profile'
                ? 'bg-luxury-gold text-luxury-black shadow-gold'
                : 'text-luxury-cream hover:bg-luxury-gold/10'
            }`}
          >
            <UserIcon className="h-5 w-5 inline mr-2" />
            Profile
          </button>
        </div>

        {/* Content */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-luxury font-bold text-luxury-gold mb-6">My Bookings</h2>
            {bookings.length === 0 ? (
              <div className="bg-luxury-black-light rounded-xl p-12 text-center border-2 border-luxury-gold/20">
                <CalendarIcon className="h-16 w-16 text-luxury-gold/50 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-luxury-cream mb-2">No bookings yet</h3>
                <p className="text-luxury-cream/70 mb-6">Book your first luxury service experience</p>
                <button
                  onClick={() => navigate('/parlour-booking')}
                  className="bg-luxury-gold text-luxury-black px-8 py-3 rounded-lg font-medium hover:bg-luxury-gold-light transition-colors duration-300"
                >
                  Book Now
                </button>
              </div>
            ) : (
              <div className="grid gap-6">
                {bookings.map((booking) => (
                  <div key={booking._id} className="bg-luxury-black-light rounded-xl p-6 border-2 border-luxury-gold/20">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-luxury font-bold text-luxury-gold mb-2">
                          {booking.service.name}
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-luxury-cream/70">Date</p>
                            <p className="text-luxury-cream font-medium">
                              {new Date(booking.date).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-luxury-cream/70">Time</p>
                            <p className="text-luxury-cream font-medium">{booking.time}</p>
                          </div>
                          <div>
                            <p className="text-luxury-cream/70">Duration</p>
                            <p className="text-luxury-cream font-medium">{booking.service.duration}</p>
                          </div>
                          <div>
                            <p className="text-luxury-cream/70">Price</p>
                            <p className="text-luxury-cream font-medium">₹{booking.service.price}</p>
                          </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-luxury-gold/20">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-luxury-cream/70 text-sm">Contact</p>
                              <p className="text-luxury-cream">{booking.contactInfo.name}</p>
                              <p className="text-luxury-cream/70 text-sm">{booking.contactInfo.email}</p>
                              <p className="text-luxury-cream/70 text-sm">{booking.contactInfo.phone}</p>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                              booking.status === 'confirmed'
                                ? 'bg-green-900 text-green-300'
                                : booking.status === 'pending'
                                ? 'bg-yellow-900 text-yellow-300'
                                : 'bg-red-900 text-red-300'
                            }`}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-luxury font-bold text-luxury-gold">My Orders</h2>
              <button onClick={fetchOrders} disabled={ordersLoading} className="text-sm text-luxury-gold hover:underline disabled:opacity-50">Refresh</button>
            </div>
            {ordersLoading ? (
              <p role="status" className="text-luxury-cream/70 py-8 text-center">Loading your orders…</p>
            ) : ordersError ? (
              <div role="alert" className="bg-luxury-black-light rounded-xl p-6 border border-luxury-gold/20">
                <p className="text-red-400">{ordersError}</p>
                <button onClick={fetchOrders} className="text-luxury-gold mt-3 underline">Try Again</button>
              </div>
            ) : orders.length === 0 ? (
              <div className="bg-luxury-black-light rounded-xl p-12 text-center border-2 border-luxury-gold/20">
                <ShoppingBagIcon className="h-16 w-16 text-luxury-gold/50 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-luxury-cream mb-2">No orders yet</h3>
                <p className="text-luxury-cream/70 mb-6">Start shopping to see your orders here</p>
                <button onClick={() => navigate('/products')} className="bg-luxury-gold text-luxury-black px-8 py-3 rounded-lg font-medium hover:bg-luxury-gold-light">Shop Now</button>
              </div>
            ) : (
              <div className="grid gap-6">
                {orders.map(order => (
                  <article key={order._id} className="bg-luxury-black-light rounded-xl p-5 sm:p-6 border border-luxury-gold/20 text-luxury-cream">
                    <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                      <div className="min-w-0">
                        <p className="text-xs text-luxury-cream/70">Order ID</p>
                        <h3 className="text-sm font-semibold break-all text-luxury-gold">{order._id}</h3>
                        <p className="text-sm text-luxury-cream/70 mt-1">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      </div>
                      <span className="rounded-full px-3 py-1 text-sm capitalize bg-luxury-gold/15 text-luxury-gold">{order.status || 'processing'}</span>
                    </div>
                    <ul className="divide-y divide-luxury-gold/20 border-y border-luxury-gold/20">
                      {order.orderItems.map((item, i) => (
                        <li key={item._id || i} className="flex justify-between gap-4 py-3 text-sm">
                          <div className="min-w-0">
                            <p className="font-medium break-words">{item.name}</p>
                            <p className="text-luxury-cream/70">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                          </div>
                          <span className="shrink-0">{formatPrice(item.price * item.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap justify-between items-end gap-3">
                      <div className="text-sm">
                        <p className="text-luxury-cream/70">{order.paymentMethod} · {order.isPaid ? 'Paid' : 'Unpaid'}</p>
                        <p className="text-luxury-cream/70">Shipping: {formatPrice(order.shippingPrice)} · Tax: {formatPrice(order.taxPrice)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-luxury-cream/70">Order total</p>
                        <p className="font-semibold text-lg text-luxury-gold">{formatPrice(order.totalPrice)}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-luxury font-bold text-luxury-gold mb-6">Profile Settings</h2>
            <div className="bg-luxury-black-light rounded-xl p-8 border-2 border-luxury-gold/20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-medium text-luxury-cream mb-2">Full Name</label>
                  <input
                    type="text"
                    value={user.name || ''}
                    readOnly
                    className="w-full px-4 py-3 bg-luxury-black border-2 border-luxury-gold/30 rounded-lg text-luxury-cream"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-luxury-cream mb-2">Email</label>
                  <input
                    type="email"
                    value={user.email || ''}
                    readOnly
                    className="w-full px-4 py-3 bg-luxury-black border-2 border-luxury-gold/30 rounded-lg text-luxury-cream"
                  />
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-luxury-gold/20">
                <h3 className="text-lg font-medium text-luxury-gold mb-4">Account Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <ShoppingBagIcon className="h-8 w-8 text-luxury-gold" />
                    </div>
                    <p className="text-2xl font-bold text-luxury-cream">{ordersLoading || ordersError ? "—" : orders.length}</p>
                    <p className="text-sm text-luxury-cream/70">Orders</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CalendarIcon className="h-8 w-8 text-luxury-gold" />
                    </div>
                    <p className="text-2xl font-bold text-luxury-cream">{bookings.length}</p>
                    <p className="text-sm text-luxury-cream/70">Bookings</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CreditCardIcon className="h-8 w-8 text-luxury-gold" />
                    </div>
                    <p className="text-2xl font-bold text-luxury-cream">{ordersLoading || ordersError ? "—" : formatPrice(orders.filter(order => order.isPaid).reduce((sum, order) => sum + order.totalPrice, 0))}</p>
                    <p className="text-sm text-luxury-cream/70">Paid total</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
