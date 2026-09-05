import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

const UserProfile = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchBookings();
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

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (loading) {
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
            <h2 className="text-2xl font-luxury font-bold text-luxury-gold mb-6">My Orders</h2>
            <div className="bg-luxury-black-light rounded-xl p-12 text-center border-2 border-luxury-gold/20">
              <ShoppingBagIcon className="h-16 w-16 text-luxury-gold/50 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-luxury-cream mb-2">No orders yet</h3>
              <p className="text-luxury-cream/70 mb-6">Start shopping to see your orders here</p>
              <button
                onClick={() => navigate('/products')}
                className="bg-luxury-gold text-luxury-black px-8 py-3 rounded-lg font-medium hover:bg-luxury-gold-light transition-colors duration-300"
              >
                Shop Now
              </button>
            </div>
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
                    <p className="text-2xl font-bold text-luxury-cream">0</p>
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
                    <p className="text-2xl font-bold text-luxury-cream">₹0</p>
                    <p className="text-sm text-luxury-cream/70">Spent</p>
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
