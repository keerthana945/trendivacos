import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../frontend/context/AuthContext';
import { CheckIcon } from 'lucide-react';
import { validateGmail, validateName, validatePhone, validateAddress, validateCity, validateState, validateZipCode, validateForm, hasFormErrors } from '../utils/validation';
import { apiUrl, productImageUrl, productImageError } from '../utils/api';

type PlacedOrder = {
  _id: string;
  orderItems: { _id?: string; name: string; price: number; quantity: number }[];
  itemsPrice: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  paymentMethod: string;
  status: string;
  createdAt?: string;
};

const formatPrice = (amount: number) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', minimumFractionDigits: 2
}).format(amount);

const Checkout = () => {
  const {
    cartItems,
    totalItems,
    totalPrice,
    clearCart
  } = useCart();
  const { user } = useAuth();

  const [step, setStep] = useState(1);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India'
  });
  const [shippingErrors, setShippingErrors] = useState<{[key: string]: string}>({});
  const [shippingTouched, setShippingTouched] = useState<{[key: string]: boolean}>({});

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (shippingErrors[name]) {
      setShippingErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleShippingFieldBlur = (field: string) => {
    setShippingTouched(prev => ({ ...prev, [field]: true }));

    // Validate on blur
    const value = shippingInfo[field as keyof typeof shippingInfo];
    let validation;

    switch (field) {
      case 'firstName':
      case 'lastName':
        validation = validateName(value);
        break;
      case 'email':
        validation = validateGmail(value);
        break;
      case 'phone':
        validation = validatePhone(value);
        break;
      case 'address':
        validation = validateAddress(value);
        break;
      case 'city':
        validation = validateCity(value);
        break;
      case 'state':
        validation = validateState(value);
        break;
      case 'zipCode':
        validation = validateZipCode(value);
        break;
      default:
        return;
    }

    if (!validation.isValid) {
      setShippingErrors(prev => ({ ...prev, [field]: validation.message || '' }));
    }
  };

  const handleSubmitShipping = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate all shipping fields
    const errors = validateForm(shippingInfo, {
      firstName: validateName,
      lastName: validateName,
      email: validateGmail,
      phone: validatePhone,
      address: validateAddress,
      city: validateCity,
      state: validateState,
      zipCode: validateZipCode
    });

    setShippingErrors(errors);
    setShippingTouched({
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      address: true,
      city: true,
      state: true,
      zipCode: true
    });

    if (hasFormErrors(errors)) {
      return;
    }

    setStep(2);
    window.scrollTo(0, 0);
  };

  const handleSubmitPayment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStep(3);
    window.scrollTo(0, 0);
  };

  const handlePlaceOrder = async () => {
    if (placingOrder) return;
    setOrderError('');
    const token = localStorage.getItem('token');
    if (!user || !token) {
      setOrderError('Please sign out and sign in again before placing an order.');
      return;
    }
    setPlacingOrder(true);
    try {
      const orderData = {
        orderItems: cartItems.map(item => ({
          product: item.id,
          name: item.name,
          image: productImageUrl(item.image),
          price: item.price,
          quantity: item.quantity
        })),
        shippingAddress: {
          name: `${shippingInfo.firstName} ${shippingInfo.lastName}`,
          line1: shippingInfo.address,
          line2: '',
          city: shippingInfo.city,
          state: shippingInfo.state,
          zip: shippingInfo.zipCode,
          country: shippingInfo.country,
          email: shippingInfo.email,
          phone: shippingInfo.phone
        },
        paymentMethod: 'Cash on Delivery',
        itemsPrice: subtotal,
        taxPrice: tax,
        shippingPrice: shipping,
        totalPrice: total
      };

      const response = await fetch(apiUrl('/api/orders'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        const savedOrder: PlacedOrder = await response.json();
        setPlacedOrder(savedOrder);
        clearCart();
        window.scrollTo(0, 0);
      } else {
        const data = await response.json();
        setOrderError(data.message || 'Failed to place order. Please try again.');
      }
    } catch (error) {
      setOrderError('Could not reach the server. Check your connection and try again.');
    } finally {
      setPlacingOrder(false);
    }
  };

  const subtotal = totalPrice;
  const shipping = 5.0;
  const tax = totalPrice * 0.1;
  const total = subtotal + shipping + tax;

  // Check if cart is empty
  if (!placedOrder && cartItems.length === 0) {
    return (
      <div className="bg-luxury-black min-h-screen py-12 text-luxury-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold mb-8 text-luxury-cream">Your Cart is Empty</h1>
          <p className="text-luxury-cream/70 mb-8">Add some products to your cart before proceeding to checkout.</p>
          <Link to="/products" className="bg-luxury-gold text-luxury-black px-6 py-3 rounded-md hover:bg-luxury-gold-light font-semibold transition-all duration-300 hover:scale-105">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (placedOrder) {
    return (
      <div className="bg-luxury-black min-h-screen py-12 text-luxury-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-luxury-black-light rounded-lg shadow-luxury border border-luxury-gold/30 p-8 text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-luxury-gold/20 mb-6">
              <CheckIcon className="h-8 w-8 text-luxury-gold" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-luxury-cream">
              Thank You For Your Order!
            </h2>
            <p className="text-luxury-cream/70 mb-6">
              Your demo order has been placed successfully. No online payment was collected.
            </p>
            <section className="text-left border border-luxury-gold/30 rounded-lg p-4 sm:p-6 mb-8">
              <h3 className="text-xl font-semibold text-luxury-cream mb-4">Order Summary</h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mb-5">
                <div>
                  <dt className="text-luxury-silver">Order ID</dt>
                  <dd className="font-medium break-all">{placedOrder._id}</dd>
                </div>
                <div>
                  <dt className="text-luxury-silver">Order status</dt>
                  <dd className="font-medium capitalize">{placedOrder.status || 'processing'}</dd>
                </div>
                <div>
                  <dt className="text-luxury-silver">Payment</dt>
                  <dd className="font-medium">{placedOrder.paymentMethod}</dd>
                </div>
                {placedOrder.createdAt && <div>
                  <dt className="text-luxury-silver">Order date</dt>
                  <dd className="font-medium">{new Date(placedOrder.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</dd>
                </div>}
              </dl>
              <ul className="divide-y divide-luxury-gold/20 border-y border-luxury-gold/20">
                {placedOrder.orderItems.map((item, index) => (
                  <li key={item._id || index} className="flex items-start justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <p className="font-medium break-words">{item.name}</p>
                      <p className="text-sm text-luxury-silver">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                    </div>
                    <p className="shrink-0 font-medium">{formatPrice(item.price * item.quantity)}</p>
                  </li>
                ))}
              </ul>
              <dl className="space-y-3 mt-5 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-luxury-silver">Subtotal</dt><dd>{formatPrice(placedOrder.itemsPrice)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-luxury-silver">Shipping</dt><dd>{formatPrice(placedOrder.shippingPrice)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-luxury-silver">Tax</dt><dd>{formatPrice(placedOrder.taxPrice)}</dd></div>
                <div className="flex justify-between gap-4 border-t border-luxury-gold/30 pt-4 text-lg font-semibold"><dt>Order total</dt><dd>{formatPrice(placedOrder.totalPrice)}</dd></div>
              </dl>
            </section>
            <Link to="/profile?tab=orders" className="inline-block mr-3 mb-3 border border-luxury-gold text-luxury-gold px-6 py-3 rounded-md font-semibold hover:bg-luxury-gold/10">
              View My Orders
            </Link>
            <Link to="/products" className="inline-block bg-luxury-gold text-luxury-black px-6 py-3 rounded-md hover:bg-luxury-gold-light font-semibold transition-all duration-300 hover:scale-105">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-luxury-black min-h-screen py-12 text-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8 text-luxury-cream">Checkout</h1>
        {/* Checkout Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <div className={`flex items-center ${step >= 1 ? 'text-luxury-gold' : 'text-gray-400'}`}>
              <div className={`rounded-full h-8 w-8 flex items-center justify-center ${step >= 1 ? 'bg-luxury-gold text-luxury-black' : 'bg-gray-600 text-gray-400'}`}>
                1
              </div>
              <span className="ml-2 text-sm font-medium hidden sm:inline text-gray-200">Shipping</span>
            </div>
            <div className={`flex-1 h-1 mx-4 ${step >= 2 ? 'bg-luxury-gold' : 'bg-gray-600'}`}></div>
            <div className={`flex items-center ${step >= 2 ? 'text-luxury-gold' : 'text-gray-400'}`}>
              <div className={`rounded-full h-8 w-8 flex items-center justify-center ${step >= 2 ? 'bg-luxury-gold text-luxury-black' : 'bg-gray-600 text-gray-400'}`}>
                2
              </div>
              <span className="ml-2 text-sm font-medium hidden sm:inline text-gray-200">Payment</span>
            </div>
            <div className={`flex-1 h-1 mx-4 ${step >= 3 ? 'bg-luxury-gold' : 'bg-gray-600'}`}></div>
            <div className={`flex items-center ${step >= 3 ? 'text-luxury-gold' : 'text-gray-400'}`}>
              <div className={`rounded-full h-8 w-8 flex items-center justify-center ${step >= 3 ? 'bg-luxury-gold text-luxury-black' : 'bg-gray-600 text-gray-400'}`}>
                3
              </div>
              <span className="ml-2 text-sm font-medium hidden sm:inline text-gray-200">Review</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-luxury-black-light rounded-lg shadow-luxury border border-luxury-gold/30 overflow-hidden">
              {/* Step 1: Shipping Information */}
              {step === 1 && (
                <form onSubmit={handleSubmitShipping} className="p-6">
                  <h2 className="text-xl font-semibold mb-6 text-luxury-cream">Shipping Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-luxury-cream mb-1">First Name</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={shippingInfo.firstName}
                        onChange={handleShippingChange}
                        onBlur={() => handleShippingFieldBlur('firstName')}
                        required
                        className={`w-full px-4 py-2 border rounded-md bg-luxury-black-light text-luxury-cream focus:ring-luxury-gold focus:border-luxury-gold ${
                          shippingErrors.firstName && shippingTouched.firstName ? 'border-red-500' : 'border-luxury-gold/30'
                        }`}
                      />
                      {shippingErrors.firstName && shippingTouched.firstName && (
                        <p className="text-red-400 text-sm mt-1">{shippingErrors.firstName}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-luxury-cream mb-1">Last Name</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={shippingInfo.lastName}
                        onChange={handleShippingChange}
                        onBlur={() => handleShippingFieldBlur('lastName')}
                        required
                        className={`w-full px-4 py-2 border rounded-md bg-luxury-black-light text-luxury-cream focus:ring-luxury-gold focus:border-luxury-gold ${
                          shippingErrors.lastName && shippingTouched.lastName ? 'border-red-500' : 'border-luxury-gold/30'
                        }`}
                      />
                      {shippingErrors.lastName && shippingTouched.lastName && (
                        <p className="text-red-400 text-sm mt-1">{shippingErrors.lastName}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-luxury-cream mb-1">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={shippingInfo.email}
                        onChange={handleShippingChange}
                        onBlur={() => handleShippingFieldBlur('email')}
                        required
                        className={`w-full px-4 py-2 border rounded-md bg-luxury-black-light text-luxury-cream focus:ring-luxury-gold focus:border-luxury-gold ${
                          shippingErrors.email && shippingTouched.email ? 'border-red-500' : 'border-luxury-gold/30'
                        }`}
                      />
                      {shippingErrors.email && shippingTouched.email && (
                        <p className="text-red-400 text-sm mt-1">{shippingErrors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-luxury-cream mb-1">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={shippingInfo.phone}
                        onChange={handleShippingChange}
                        onBlur={() => handleShippingFieldBlur('phone')}
                        required
                        className={`w-full px-4 py-2 border rounded-md bg-luxury-black-light text-luxury-cream focus:ring-luxury-gold focus:border-luxury-gold ${
                          shippingErrors.phone && shippingTouched.phone ? 'border-red-500' : 'border-luxury-gold/30'
                        }`}
                      />
                      {shippingErrors.phone && shippingTouched.phone && (
                        <p className="text-red-400 text-sm mt-1">{shippingErrors.phone}</p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="address" className="block text-sm font-medium text-luxury-cream mb-1">Address</label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        value={shippingInfo.address}
                        onChange={handleShippingChange}
                        onBlur={() => handleShippingFieldBlur('address')}
                        required
                        className={`w-full px-4 py-2 border rounded-md bg-luxury-black-light text-luxury-cream focus:ring-luxury-gold focus:border-luxury-gold ${
                          shippingErrors.address && shippingTouched.address ? 'border-red-500' : 'border-luxury-gold/30'
                        }`}
                      />
                      {shippingErrors.address && shippingTouched.address && (
                        <p className="text-red-400 text-sm mt-1">{shippingErrors.address}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-luxury-cream mb-1">City</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={shippingInfo.city}
                        onChange={handleShippingChange}
                        onBlur={() => handleShippingFieldBlur('city')}
                        required
                        className={`w-full px-4 py-2 border rounded-md bg-luxury-black-light text-luxury-cream focus:ring-luxury-gold focus:border-luxury-gold ${
                          shippingErrors.city && shippingTouched.city ? 'border-red-500' : 'border-luxury-gold/30'
                        }`}
                      />
                      {shippingErrors.city && shippingTouched.city && (
                        <p className="text-red-400 text-sm mt-1">{shippingErrors.city}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="state" className="block text-sm font-medium text-luxury-cream mb-1">State / Province</label>
                      <input
                        type="text"
                        id="state"
                        name="state"
                        value={shippingInfo.state}
                        onChange={handleShippingChange}
                        onBlur={() => handleShippingFieldBlur('state')}
                        required
                        className={`w-full px-4 py-2 border rounded-md bg-luxury-black-light text-luxury-cream focus:ring-luxury-gold focus:border-luxury-gold ${
                          shippingErrors.state && shippingTouched.state ? 'border-red-500' : 'border-luxury-gold/30'
                        }`}
                      />
                      {shippingErrors.state && shippingTouched.state && (
                        <p className="text-red-400 text-sm mt-1">{shippingErrors.state}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="zipCode" className="block text-sm font-medium text-luxury-cream mb-1">ZIP / Postal Code</label>
                      <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        value={shippingInfo.zipCode}
                        onChange={handleShippingChange}
                        onBlur={() => handleShippingFieldBlur('zipCode')}
                        required
                        className={`w-full px-4 py-2 border rounded-md bg-luxury-black-light text-luxury-cream focus:ring-luxury-gold focus:border-luxury-gold ${
                          shippingErrors.zipCode && shippingTouched.zipCode ? 'border-red-500' : 'border-luxury-gold/30'
                        }`}
                      />
                      {shippingErrors.zipCode && shippingTouched.zipCode && (
                        <p className="text-red-400 text-sm mt-1">{shippingErrors.zipCode}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-sm font-medium text-luxury-cream mb-1">Country</label>
                      <select id="country" name="country" value={shippingInfo.country} onChange={handleShippingChange} className="w-full px-4 py-2 border border-luxury-gold/30 rounded-md bg-luxury-black-light text-luxury-cream focus:ring-luxury-gold focus:border-luxury-gold">
                        <option value="India">India</option>
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Australia">Australia</option>
                        <option value="Germany">Germany</option>
                        <option value="France">France</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-8 flex justify-end">
                    <button type="submit" className="bg-luxury-gold text-luxury-black px-6 py-2 rounded-md hover:bg-luxury-gold-light font-luxury">
                      Continue to Payment
                    </button>
                  </div>
                </form>
              )}

              {/* Step 2: Payment Information */}
              {step === 2 && (
                <form onSubmit={handleSubmitPayment} className="p-6">
                  <h2 className="text-xl font-semibold mb-6 text-luxury-cream">Payment Information</h2>
                  <div className="mb-6 bg-luxury-black-light p-4 rounded-md border border-luxury-gold/30">
                    <p className="font-medium text-luxury-cream">Cash on Delivery</p>
                    <p className="mt-2 text-luxury-silver">This is a portfolio demo. No online payment or actual delivery will take place.</p>
                  </div>
                  <div className="mt-8 flex justify-between">
                    <button type="button" onClick={() => setStep(1)} className="text-luxury-silver hover:text-luxury-cream">
                      Back to Shipping
                    </button>
                    <button type="submit" className="bg-luxury-gold text-luxury-black px-6 py-2 rounded-md hover:bg-luxury-gold-light font-luxury">
                      Review Order
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Order Review */}
              {step === 3 && (
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-6 text-luxury-cream">Review Your Order</h2>

                  {/* Shipping Info */}
                  <div className="mb-6">
                    <h3 className="text-lg font-medium mb-3 text-luxury-cream">Shipping Information</h3>
                    <div className="bg-luxury-black-light p-4 rounded-md border border-luxury-gold/30">
                      <p className="font-medium text-luxury-cream">{shippingInfo.firstName} {shippingInfo.lastName}</p>
                      <p className="text-luxury-cream/70">{shippingInfo.address}</p>
                      <p className="text-luxury-cream/70">{shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}</p>
                      <p className="text-luxury-cream/70">{shippingInfo.country}</p>
                      <p className="mt-2 text-luxury-cream/70">{shippingInfo.email}</p>
                      <p className="text-luxury-cream/70">{shippingInfo.phone}</p>
                    </div>
                    <button type="button" onClick={() => setStep(1)} className="text-luxury-gold text-sm mt-2 hover:text-luxury-gold-light">Edit</button>
                  </div>

                  {/* Payment Info */}
                  <div className="mb-6">
                    <h3 className="text-lg font-medium mb-3 text-luxury-cream">Payment Information</h3>
                    <div className="bg-luxury-black-light p-4 rounded-md border border-luxury-gold/30">
                      <p className="font-medium text-luxury-cream">Cash on Delivery</p>
                      <p className="text-luxury-cream/70">Demo order — no online payment.</p>
                    </div>
                    <button type="button" onClick={() => setStep(2)} className="text-luxury-gold text-sm mt-2 hover:text-luxury-gold-light">Edit</button>
                  </div>

                  {/* Order Items */}
                  <div className="mb-6">
                    <h3 className="text-lg font-medium mb-3 text-luxury-cream">Order Items</h3>
                    <div className="bg-luxury-black-light rounded-md overflow-hidden border border-luxury-gold/30">
                      <ul className="divide-y divide-luxury-gold/30">
                        {cartItems.map(item => (
                          <li key={item.id} className="p-4 flex items-center">
                            <div className="flex-shrink-0 w-16 h-16">
                              <img src={productImageUrl(item.image)} onError={productImageError} alt={item.name} className="w-full h-full object-cover rounded-md" />
                            </div>
                            <div className="ml-4 flex-1">
                              <div className="flex justify-between">
                                <div>
                                  <h4 className="text-sm font-medium text-luxury-cream">{item.name}</h4>
                                  <p className="text-sm text-luxury-silver">Qty: {item.quantity}</p>
                                </div>
                                <p className="text-sm font-medium text-luxury-cream">₹{(item.price * item.quantity).toFixed(2)}</p>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link to="/cart" className="text-luxury-gold text-sm mt-2 hover:text-luxury-gold-light inline-block">Edit Cart</Link>
                  </div>

                  {orderError && <p role="alert" className="mt-4 text-red-400">{orderError}</p>}
                  <div className="mt-8 flex justify-between">
                    <button type="button" onClick={() => setStep(2)} className="text-luxury-silver hover:text-luxury-cream">Back to Payment</button>
                    <button type="button" onClick={handlePlaceOrder} disabled={placingOrder} className="bg-luxury-gold text-luxury-black px-6 py-2 rounded-md hover:bg-luxury-gold-light font-luxury disabled:opacity-60">{placingOrder ? 'Placing order…' : 'Place Order'}</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-luxury-black-light rounded-lg shadow-luxury border border-luxury-gold/30 p-6 sticky top-6">
              <h2 className="text-lg font-medium text-luxury-cream mb-4">Order Summary</h2>
              <div className="flow-root mb-4">
                <ul className="-my-4 divide-y divide-luxury-gold/30">
                  {cartItems.map(item => (
                    <li key={item.id} className="py-4 flex items-center">
                      <div className="flex-shrink-0 w-10 h-10">
                        <img src={productImageUrl(item.image)} onError={productImageError} alt={item.name} className="w-full h-full object-cover rounded-md" />
                      </div>
                      <div className="ml-3 flex-1">
                        <div className="flex justify-between">
                          <p className="text-sm font-medium text-luxury-cream">{item.name}</p>
                          <p className="text-sm font-medium text-luxury-cream">₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className="text-sm text-luxury-silver">Qty {item.quantity}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <p className="text-luxury-silver">Subtotal ({totalItems} items)</p>
                  <p className="text-luxury-cream">₹{subtotal.toFixed(2)}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-luxury-silver">Shipping</p>
                  <p className="text-luxury-cream">₹{shipping.toFixed(2)}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-luxury-silver">Tax</p>
                  <p className="text-luxury-cream">₹{tax.toFixed(2)}</p>
                </div>
                <div className="border-t border-luxury-gold/30 pt-4 flex justify-between">
                  <p className="text-lg font-medium text-luxury-cream">Total</p>
                  <p className="text-lg font-medium text-luxury-cream">₹{total.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
