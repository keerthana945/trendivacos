import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { apiUrl } from '../../utils/api';
import {
  TrashIcon,
  PlusIcon,
  UsersIcon,
  ShoppingBagIcon,
  ClipboardListIcon,
  CalendarIcon,
  BarChart3Icon,
  EditIcon,
  EyeIcon,
  PackageIcon,
  UserCheckIcon,
  XIcon
} from 'lucide-react';

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  countInStock: number;
  images: string[];
  isNew: boolean;
  isFeatured: boolean;
}

interface User {
  _id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  createdAt: string;
}

interface Order {
  _id: string;
  user: { _id: string; name: string; email: string };
  orderItems: Array<{ name: string; price: number; quantity: number }>;
  totalPrice: number;
  status: string;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
}

interface Booking {
  _id: string;
  user: { _id: string; name: string; email: string };
  service: {
    name: string;
    price: number;
    duration: string;
    description: string;
  };
  date: string;
  time: string;
  status: string;
  createdAt: string;
}

const Admin: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    countInStock: '',
    images: '',
    isNew: false,
    isFeatured: false
  });

  // Redirect if not admin
  if (!isAuthenticated || !user?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  useEffect(() => {
    if (activeTab === 'products') fetchProducts();
    else if (activeTab === 'users') fetchUsers();
    else if (activeTab === 'orders') fetchOrders();
    else if (activeTab === 'bookings') fetchBookings();
    else setLoading(false);
  }, [activeTab]);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(apiUrl('/api/products'), {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setProducts(data.products);
      } else {
        setError(data.message || 'Failed to fetch products');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(apiUrl('/api/users'), {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setUsers(data);
      } else {
        setError(data.message || 'Failed to fetch users');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(apiUrl('/api/orders'), {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setOrders(data);
      } else {
        setError(data.message || 'Failed to fetch orders');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(apiUrl('/api/bookings/all'), {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setBookings(data);
      } else {
        setError(data.message || 'Failed to fetch bookings');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const productData = {
        ...newProduct,
        price: parseFloat(newProduct.price),
        countInStock: parseInt(newProduct.countInStock),
        images: newProduct.images.split(',').map(img => img.trim())
      };

      const response = await fetch(apiUrl('/api/products'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(productData)
      });

      if (response.ok) {
        setShowAddForm(false);
        setNewProduct({
          name: '',
          price: '',
          description: '',
          category: '',
          countInStock: '',
          images: '',
          isNew: false,
          isFeatured: false
        });
        fetchProducts();
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to add product');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(apiUrl(`/api/products/${productId}`), {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        fetchProducts();
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to delete product');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(apiUrl(`/api/users/${userId}`), {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        fetchUsers();
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to delete user');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(apiUrl(`/api/orders/${orderId}`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      if (response.ok) {
        fetchOrders();
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to update order status');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }
  };

  const handleUpdateBookingStatus = async (bookingId: string, status: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(apiUrl(`/api/bookings/${bookingId}/status`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      if (response.ok) {
        fetchBookings();
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to update booking status');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }
  };

  const renderDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-luxury-black-light p-6 rounded-xl border-2 border-luxury-gold/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-luxury-cream/70 text-sm">Total Products</p>
            <p className="text-2xl font-bold text-luxury-gold">{products.length}</p>
          </div>
          <PackageIcon className="h-8 w-8 text-luxury-gold" />
        </div>
      </div>
      <div className="bg-luxury-black-light p-6 rounded-xl border-2 border-luxury-gold/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-luxury-cream/70 text-sm">Total Users</p>
            <p className="text-2xl font-bold text-luxury-gold">{users.length}</p>
          </div>
          <UsersIcon className="h-8 w-8 text-luxury-gold" />
        </div>
      </div>
      <div className="bg-luxury-black-light p-6 rounded-xl border-2 border-luxury-gold/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-luxury-cream/70 text-sm">Total Orders</p>
            <p className="text-2xl font-bold text-luxury-gold">{orders.length}</p>
          </div>
          <ShoppingBagIcon className="h-8 w-8 text-luxury-gold" />
        </div>
      </div>
      <div className="bg-luxury-black-light p-6 rounded-xl border-2 border-luxury-gold/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-luxury-cream/70 text-sm">Total Bookings</p>
            <p className="text-2xl font-bold text-luxury-gold">{bookings.length}</p>
          </div>
          <CalendarIcon className="h-8 w-8 text-luxury-gold" />
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-luxury-gold">Products Management</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-gold-gradient text-luxury-black px-6 py-3 rounded-lg font-bold hover:shadow-gold transition-all duration-300 flex items-center gap-2"
        >
          <PlusIcon className="h-5 w-5" />
          Add Product
        </button>
      </div>

      {showAddForm && (
        <div className="bg-luxury-black-light p-6 rounded-xl border-2 border-luxury-gold/30 mb-8">
          <h3 className="text-xl font-bold text-luxury-gold mb-4">Add New Product</h3>
          <form onSubmit={handleAddProduct} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Product Name" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="w-full px-4 py-3 bg-luxury-black border-2 border-luxury-gold/30 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none" required />
              <input type="number" step="0.01" placeholder="Price" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} className="w-full px-4 py-3 bg-luxury-black border-2 border-luxury-gold/30 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none" required />
              <input type="text" placeholder="Category" value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})} className="w-full px-4 py-3 bg-luxury-black border-2 border-luxury-gold/30 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none" required />
              <input type="number" placeholder="Stock Count" value={newProduct.countInStock} onChange={(e) => setNewProduct({...newProduct, countInStock: e.target.value})} className="w-full px-4 py-3 bg-luxury-black border-2 border-luxury-gold/30 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none" required />
            </div>
            <textarea placeholder="Description" value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} className="w-full px-4 py-3 bg-luxury-black border-2 border-luxury-gold/30 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none h-24" required />
            <input type="text" placeholder="Image URLs (comma separated)" value={newProduct.images} onChange={(e) => setNewProduct({...newProduct, images: e.target.value})} className="w-full px-4 py-3 bg-luxury-black border-2 border-luxury-gold/30 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none" required />
            <div className="flex gap-4">
              <label className="flex items-center gap-2"><input type="checkbox" checked={newProduct.isNew} onChange={(e) => setNewProduct({...newProduct, isNew: e.target.checked})} className="rounded border-luxury-gold/30" /><span className="text-luxury-cream">New Product</span></label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={newProduct.isFeatured} onChange={(e) => setNewProduct({...newProduct, isFeatured: e.target.checked})} className="rounded border-luxury-gold/30" /><span className="text-luxury-cream">Featured Product</span></label>
            </div>
            <div className="flex gap-4">
              <button type="submit" className="bg-gold-gradient text-luxury-black px-6 py-3 rounded-lg font-bold hover:shadow-gold transition-all duration-300">Add Product</button>
              <button type="button" onClick={() => setShowAddForm(false)} className="bg-gray-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-700 transition-all duration-300">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-luxury-black-light rounded-xl border-2 border-luxury-gold/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-luxury-gold/10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-gold/20">
              {products.map((product) => (
                <tr key={product._id} className="hover:bg-luxury-gold/5">
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{product.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{product.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">₹{product.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{product.countInStock}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button onClick={() => handleDeleteProduct(product._id)} className="text-red-400 hover:text-red-300 transition-colors duration-200"><TrashIcon className="h-5 w-5" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div>
      <h2 className="text-2xl font-bold text-luxury-gold mb-6">Users Management</h2>
      <div className="bg-luxury-black-light rounded-xl border-2 border-luxury-gold/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-luxury-gold/10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Joined</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-gold/20">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-luxury-gold/5">
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{user.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">
                    <span className={`px-2 py-1 rounded-full text-xs ${user.isAdmin ? 'bg-luxury-gold/20 text-luxury-gold' : 'bg-gray-600 text-gray-300'}`}>
                      {user.isAdmin ? 'Admin' : 'User'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button onClick={() => handleDeleteUser(user._id)} className="text-red-400 hover:text-red-300 transition-colors duration-200"><TrashIcon className="h-5 w-5" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div>
      <h2 className="text-2xl font-bold text-luxury-gold mb-6">Orders Management</h2>
      <div className="bg-luxury-black-light rounded-xl border-2 border-luxury-gold/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-luxury-gold/10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Items</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-gold/20">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-luxury-gold/5">
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream font-mono text-sm">{order._id.slice(-8)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{order.user.name}</td>
                  <td className="px-6 py-4 text-luxury-cream">
                    {order.orderItems.map((item, index) => (
                      <div key={index} className="text-sm">
                        {item.name} (x{item.quantity})
                      </div>
                    ))}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">₹{order.totalPrice}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={order.status}
                      onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                      className="bg-luxury-black border border-luxury-gold/30 rounded px-2 py-1 text-luxury-cream text-sm"
                    >
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="text-blue-400 hover:text-blue-300 transition-colors duration-200"><EyeIcon className="h-5 w-5" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderBookings = () => (
    <div>
      <h2 className="text-2xl font-bold text-luxury-gold mb-6">Bookings Management</h2>
      <div className="bg-luxury-black-light rounded-xl border-2 border-luxury-gold/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-luxury-gold/10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Service</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-luxury-gold uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-gold/20">
              {bookings.map((booking) => (
                <tr key={booking._id} className="hover:bg-luxury-gold/5">
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{booking.user.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{booking.service.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{booking.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-luxury-cream">{booking.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={booking.status}
                      onChange={(e) => handleUpdateBookingStatus(booking._id, e.target.value)}
                      className="bg-luxury-black border border-luxury-gold/30 rounded px-2 py-1 text-luxury-cream text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="text-blue-400 hover:text-blue-300 transition-colors duration-200"><EyeIcon className="h-5 w-5" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-luxury-black flex items-center justify-center">
        <div className="text-luxury-gold text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-black text-luxury-cream py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-luxury font-bold bg-gold-gradient bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
        </div>

        {error && (
          <div className="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-luxury-gold/30">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3Icon },
            { id: 'products', label: 'Products', icon: PackageIcon },
            { id: 'users', label: 'Users', icon: UsersIcon },
            { id: 'orders', label: 'Orders', icon: ShoppingBagIcon },
            { id: 'bookings', label: 'Bookings', icon: CalendarIcon }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-t-lg font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-luxury-gold text-luxury-black border-b-2 border-luxury-gold'
                  : 'text-luxury-cream hover:text-luxury-gold hover:bg-luxury-gold/10'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-8">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'products' && renderProducts()}
          {activeTab === 'users' && renderUsers()}
          {activeTab === 'orders' && renderOrders()}
          {activeTab === 'bookings' && renderBookings()}
        </div>
      </div>
    </div>
  );
};

export default Admin;
