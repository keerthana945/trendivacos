import React, { useState } from 'react';
import { Calendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useAuth } from '../context/AuthContext';
import { CheckIcon, ClockIcon, CalendarIcon, XCircleIcon } from 'lucide-react';
import { validateName, validateEmail, validatePhone, validateGmail } from '../../utils/validation';
import { apiUrl } from '../../utils/api';
type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

interface Service {
  id: number;
  name: string;
  description: string;
  duration: string;
  price: number;
  image: string;
}
interface TimeSlot {
  id: number;
  time: string;
  available: boolean;
}
const ParlourBooking = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [date, setDate] = useState<Date>(new Date());

  const handleDateChange = (value: Value) => {
    if (value instanceof Date) {
      setDate(value);
    } else if (Array.isArray(value) && value[0] instanceof Date) {
      setDate(value[0]);
    }
  };
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<{
    name: string;
    email: string;
    phone: string;
    notes: string;
  }>({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    notes: ''
  });

  const [validationErrors, setValidationErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
  }>({});
  const [bookingError, setBookingError] = useState<string>('');
  const services: Service[] = [{
    id: 1,
    name: 'Facial Treatment',
    description: 'Revitalize your skin with our premium facial treatments tailored to your skin type.',
    duration: '60 min',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 2,
    name: 'Hair Styling',
    description: 'Professional hair styling and treatment services by our expert stylists.',
    duration: '45 min',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 3,
    name: 'Manicure & Pedicure',
    description: 'Pamper your hands and feet with our deluxe nail care treatments.',
    duration: '90 min',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 4,
    name: 'Full Body Massage',
    description: 'Relax and rejuvenate with our therapeutic full body massage.',
    duration: '75 min',
    price: 4000,
    image: 'https://tse4.mm.bing.net/th/id/OIP.sW5qUePC7Ne-g0Lw36wj1AHaEc?pid=Api&P=0&h=180'
  }, {
    id: 5,
    name: 'Makeup Application',
    description: 'Professional makeup application for any occasion by our skilled artists.',
    duration: '60 min',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 6,
    name: 'Eyebrow Shaping',
    description: 'Expert eyebrow threading and shaping to enhance your facial features.',
    duration: '30 min',
    price: 200,
    image: 'https://tse3.mm.bing.net/th/id/OIP.gglb3ojAXix6XPGwEXXiDAHaFB?pid=Api&P=0&h=180'
  }];
  // Generate time slots for the selected date
  const generateTimeSlots = (): TimeSlot[] => {
    // In a real app, these would come from an API based on availability
    return [{
      id: 1,
      time: '09:00 AM',
      available: true
    }, {
      id: 2,
      time: '10:00 AM',
      available: true
    }, {
      id: 3,
      time: '11:00 AM',
      available: false
    }, {
      id: 4,
      time: '12:00 PM',
      available: true
    }, {
      id: 5,
      time: '01:00 PM',
      available: true
    }, {
      id: 6,
      time: '02:00 PM',
      available: false
    }, {
      id: 7,
      time: '03:00 PM',
      available: true
    }, {
      id: 8,
      time: '04:00 PM',
      available: true
    }, {
      id: 9,
      time: '05:00 PM',
      available: true
    }];
  };
  const timeSlots = generateTimeSlots();
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setBookingDetails(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear validation error when user starts typing
    if (validationErrors[name as keyof typeof validationErrors]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form fields
    const errors: typeof validationErrors = {};

    const nameValidation = validateName(bookingDetails.name);
    if (!nameValidation.isValid) {
      errors.name = nameValidation.message;
    }

    const emailValidation = validateGmail(bookingDetails.email);
    if (!emailValidation.isValid) {
      errors.email = emailValidation.message;
    }

    const phoneValidation = validatePhone(bookingDetails.phone);
    if (!phoneValidation.isValid) {
      errors.phone = phoneValidation.message;
    }

    setValidationErrors(errors);

    // If there are validation errors, don't proceed
    if (Object.keys(errors).length > 0) {
      return;
    }

    try {
      setBookingError('');
      const bookingData = {
        service: {
          name: selectedService?.name,
          price: selectedService?.price,
          duration: selectedService?.duration,
          description: selectedService?.description
        },
        date: date.toISOString(),
        time: selectedTimeSlot?.time,
        notes: bookingDetails.notes,
        contactInfo: {
          name: bookingDetails.name,
          email: bookingDetails.email,
          phone: bookingDetails.phone
        }
      };

      const token = localStorage.getItem('token');
      if (!token) {
        setBookingError('Please login to make a booking');
        return;
      }

      const response = await fetch(apiUrl('/api/bookings'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(bookingData)
      });

      if (response.ok) {
        setBookingConfirmed(true);
      } else {
        const errorData = await response.json();
        setBookingError(errorData.message || 'Booking failed. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
      setBookingError('Network error. Please check your connection and try again.');
    }
  };
  const handleNextStep = () => {
    if (bookingStep < 3) {
      setBookingStep(bookingStep + 1);
    }
  };
  const handlePrevStep = () => {
    if (bookingStep > 1) {
      setBookingStep(bookingStep - 1);
    }
  };
  return <div className="bg-luxury-black min-h-screen py-20 text-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl lg:text-5xl font-luxury font-bold mb-12 bg-gold-gradient bg-clip-text text-transparent text-center">Book a Luxury Parlour Service</h1>
        {/* Booking Progress */}
        <div className="mb-16">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${bookingStep >= 1 ? 'bg-luxury-gold text-luxury-black shadow-gold' : 'bg-luxury-black-light text-luxury-cream/50 border-2 border-luxury-gold/30'}`}>
                1
              </div>
              <span className="text-sm mt-3 text-luxury-cream/80 font-medium">Select Service</span>
            </div>
            <div className={`flex-1 h-1 mx-4 transition-all duration-300 ${bookingStep >= 2 ? 'bg-luxury-gold' : 'bg-luxury-gold/30'}`}></div>
            <div className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${bookingStep >= 2 ? 'bg-luxury-gold text-luxury-black shadow-gold' : 'bg-luxury-black-light text-luxury-cream/50 border-2 border-luxury-gold/30'}`}>
                2
              </div>
              <span className="text-sm mt-3 text-luxury-cream/80 font-medium">Choose Date & Time</span>
            </div>
            <div className={`flex-1 h-1 mx-4 transition-all duration-300 ${bookingStep >= 3 ? 'bg-luxury-gold' : 'bg-luxury-gold/30'}`}></div>
            <div className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${bookingStep >= 3 ? 'bg-luxury-gold text-luxury-black shadow-gold' : 'bg-luxury-black-light text-luxury-cream/50 border-2 border-luxury-gold/30'}`}>
                3
              </div>
              <span className="text-sm mt-3 text-luxury-cream/80 font-medium">Confirm Booking</span>
            </div>
          </div>
        </div>
        {bookingConfirmed ? <div className="luxury-gradient rounded-xl shadow-luxury p-12 text-center border-2 border-luxury-gold/30">
            <div className="w-24 h-24 bg-luxury-gold/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-luxury-gold">
              <CheckIcon className="h-12 w-12 text-luxury-gold" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-luxury font-bold text-luxury-cream mb-6">
              Booking Confirmed!
            </h2>
            <p className="text-luxury-cream/80 mb-10 text-lg leading-relaxed">
              Thank you for booking with Trendiva. We've sent a confirmation
              email with all the details.
            </p>
            <div className="bg-luxury-black-light/50 backdrop-blur-sm p-8 rounded-xl mb-10 border border-luxury-gold/20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-left">
                  <p className="text-luxury-gold font-medium text-sm uppercase tracking-wider">Service</p>
                  <p className="font-luxury font-bold text-luxury-cream text-lg mt-1">{selectedService?.name}</p>
                </div>
                <div className="text-left">
                  <p className="text-luxury-gold font-medium text-sm uppercase tracking-wider">Date & Time</p>
                  <p className="font-medium text-luxury-cream mt-1">
                    {date instanceof Date && date.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
                    , {selectedTimeSlot?.time}
                  </p>
                </div>
                <div className="text-left">
                  <p className="text-luxury-gold font-medium text-sm uppercase tracking-wider">Duration</p>
                  <p className="font-medium text-luxury-cream mt-1">{selectedService?.duration}</p>
                </div>
                <div className="text-left">
                  <p className="text-luxury-gold font-medium text-sm uppercase tracking-wider">Price</p>
                  <p className="font-luxury font-bold text-luxury-gold text-xl mt-1">
                    ₹{selectedService?.price.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <button onClick={() => {
            setBookingConfirmed(false);
            setBookingStep(1);
            setSelectedService(null);
            setSelectedTimeSlot(null);
            setDate(new Date());
          }} className="bg-gold-gradient text-luxury-black px-8 py-4 rounded-lg font-bold hover:shadow-gold transition-all duration-300 hover:scale-105 border-2 border-luxury-gold hover:border-luxury-gold-light">
                Book Another Service
              </button>
            </div>
          </div> : <div className="luxury-gradient rounded-xl shadow-luxury overflow-hidden border-2 border-luxury-gold/30">
            {/* Step 1: Select Service */}
            {bookingStep === 1 && <div className="p-8">
                <h2 className="text-3xl font-luxury font-bold mb-8 text-luxury-cream text-center">
                  Select a Luxury Service
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {services.map(service => <div key={service.id} onClick={() => setSelectedService(service)} className={`luxury-gradient rounded-xl overflow-hidden cursor-pointer transition-all duration-500 hover-luxury border-2 group ${selectedService?.id === service.id ? 'border-luxury-gold ring-2 ring-luxury-gold/50 shadow-gold' : 'border-luxury-gold/30 hover:border-luxury-gold'}`}>
                      <div className="relative">
                        <div className="h-56 overflow-hidden">
                          <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        </div>
                        <div className="absolute top-4 right-4 bg-luxury-gold/90 backdrop-blur-sm text-luxury-black px-3 py-1 rounded-full text-xs font-bold shadow-gold">
                          Premium
                        </div>
                      </div>
                      <div className="p-6 bg-luxury-black-light">
                        <h3 className="font-luxury font-bold text-xl mb-2 text-luxury-cream group-hover:text-luxury-gold transition-colors duration-300">
                          {service.name}
                        </h3>
                        <p className="text-luxury-cream/80 text-sm mb-4 leading-relaxed">
                          {service.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center text-luxury-gold">
                            <ClockIcon className="h-5 w-5 mr-2" />
                            <span className="text-sm font-medium">{service.duration}</span>
                          </div>
                          <span className="font-luxury font-bold text-luxury-gold text-xl">
                            ₹{service.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>)}
                </div>
                <div className="mt-10 flex justify-end">
                  <button onClick={handleNextStep} disabled={!selectedService} className={`px-8 py-4 rounded-lg font-bold transition-all duration-300 ${selectedService ? 'bg-gold-gradient text-luxury-black hover:shadow-gold hover:scale-105 border-2 border-luxury-gold hover:border-luxury-gold-light' : 'bg-luxury-black-light text-luxury-cream/50 border-2 border-luxury-gold/30 cursor-not-allowed'}`}>
                    Continue to Date & Time
                  </button>
                </div>
              </div>}
            {/* Step 2: Choose Date & Time */}
            {bookingStep === 2 && <div className="p-8">
                <h2 className="text-3xl font-luxury font-bold mb-8 text-luxury-cream text-center">
                  Choose Date & Time
                </h2>
                <div className="flex flex-col md:flex-row gap-10">
                  {/* Calendar */}
                  <div className="md:w-1/2">
                    <h3 className="text-xl font-luxury font-bold mb-6 text-luxury-gold">Select a Date</h3>
                    <div className="calendar-container bg-luxury-black-light/50 backdrop-blur-sm p-6 rounded-xl border-2 border-luxury-gold/30">
                      <Calendar onChange={handleDateChange} value={date} minDate={new Date()} className="rounded-lg shadow-luxury border-2 border-luxury-gold/50 text-luxury-cream" />
                    </div>
                  </div>
                  {/* Time Slots */}
                  <div className="md:w-1/2">
                    <h3 className="text-xl font-luxury font-bold mb-6 text-luxury-gold">Select a Time</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {timeSlots.map(slot => <button key={slot.id} onClick={() => setSelectedTimeSlot(slot)} disabled={!slot.available} className={`px-6 py-4 rounded-lg border-2 text-center font-bold transition-all duration-300 ${!slot.available ? 'bg-luxury-black-light/30 text-luxury-cream/30 border-luxury-gold/20 cursor-not-allowed' : selectedTimeSlot?.id === slot.id ? 'bg-luxury-gold text-luxury-black border-luxury-gold shadow-gold' : 'border-luxury-gold/50 text-luxury-cream hover:border-luxury-gold hover:bg-luxury-gold/10'}`}>
                          {slot.time}
                        </button>)}
                    </div>
                    {!selectedTimeSlot && <p className="text-luxury-gold mt-6 text-sm font-medium">
                        Please select an available time slot.
                      </p>}
                  </div>
                </div>
                <div className="mt-10 flex justify-between">
                  <button onClick={handlePrevStep} className="px-8 py-4 border-2 border-luxury-gold/50 rounded-lg text-luxury-cream font-bold hover:bg-luxury-gold/10 transition-all duration-300">
                    Back
                  </button>
                  <button onClick={handleNextStep} disabled={!selectedTimeSlot} className={`px-8 py-4 rounded-lg font-bold transition-all duration-300 ${selectedTimeSlot ? 'bg-gold-gradient text-luxury-black hover:shadow-gold hover:scale-105 border-2 border-luxury-gold hover:border-luxury-gold-light' : 'bg-luxury-black-light text-luxury-cream/50 border-2 border-luxury-gold/30 cursor-not-allowed'}`}>
                    Continue to Confirm
                  </button>
                </div>
              </div>}
            {/* Step 3: Confirm Booking */}
            {bookingStep === 3 && <div className="p-8">
                <h2 className="text-3xl font-luxury font-bold mb-8 text-luxury-cream text-center">
                  Confirm Your Luxury Booking
                </h2>
                <div className="bg-luxury-black-light/50 backdrop-blur-sm p-8 rounded-xl mb-10 border-2 border-luxury-gold/30">
                  <h3 className="font-luxury font-bold text-2xl mb-6 text-luxury-gold">Booking Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center">
                      <div className="bg-luxury-gold/20 p-3 rounded-full mr-4 border border-luxury-gold">
                        <CalendarIcon className="h-6 w-6 text-luxury-gold" />
                      </div>
                      <div>
                        <p className="text-luxury-gold font-medium text-sm uppercase tracking-wider">Date</p>
                        <p className="font-luxury font-bold text-luxury-cream text-lg">
                          {date instanceof Date && date.toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="bg-luxury-gold/20 p-3 rounded-full mr-4 border border-luxury-gold">
                        <ClockIcon className="h-6 w-6 text-luxury-gold" />
                      </div>
                      <div>
                        <p className="text-luxury-gold font-medium text-sm uppercase tracking-wider">Time</p>
                        <p className="font-luxury font-bold text-luxury-cream text-lg">{selectedTimeSlot?.time}</p>
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-luxury-gold font-medium text-sm uppercase tracking-wider mb-3">Service</p>
                      <div className="flex items-center bg-luxury-black/50 p-4 rounded-lg border border-luxury-gold/20">
                        <img src={selectedService?.image} alt={selectedService?.name} className="w-16 h-16 rounded-lg object-cover mr-4 border-2 border-luxury-gold/30" />
                        <div className="flex-1">
                          <p className="font-luxury font-bold text-luxury-cream text-xl">{selectedService?.name}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-luxury-gold font-medium">
                              {selectedService?.duration}
                            </span>
                            <span className="font-luxury font-bold text-luxury-gold text-2xl">
                              ₹{selectedService?.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <form onSubmit={handleBookingSubmit}>
                  <h3 className="font-luxury font-bold text-2xl mb-6 text-luxury-gold">Your Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {bookingError && (
                      <div className="md:col-span-2 bg-red-900 text-red-300 p-3 rounded-md mb-4">
                        {bookingError}
                      </div>
                    )}
                    <div>
                      <label htmlFor="name" className="block text-luxury-gold font-medium text-sm uppercase tracking-wider mb-2">
                        Full Name
                      </label>
                      <input type="text" id="name" name="name" value={bookingDetails.name} onChange={handleInputChange} required className="w-full px-6 py-4 bg-luxury-black-light/50 border-2 border-luxury-gold/30 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all duration-300" />
                      {validationErrors.name && (
                        <p className="text-sm text-red-400 mt-2 flex items-center">
                          <XCircleIcon className="h-4 w-4 mr-1" />
                          {validationErrors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-luxury-gold font-medium text-sm uppercase tracking-wider mb-2">
                        Email Address
                      </label>
                      <input type="email" id="email" name="email" value={bookingDetails.email} onChange={handleInputChange} required className="w-full px-6 py-4 bg-luxury-black-light/50 border-2 border-luxury-gold/30 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all duration-300" />
                      {validationErrors.email && (
                        <p className="text-sm text-red-400 mt-2 flex items-center">
                          <XCircleIcon className="h-4 w-4 mr-1" />
                          {validationErrors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-luxury-gold font-medium text-sm uppercase tracking-wider mb-2">
                        Phone Number
                      </label>
                      <input type="tel" id="phone" name="phone" value={bookingDetails.phone} onChange={handleInputChange} required className="w-full px-6 py-4 bg-luxury-black-light/50 border-2 border-luxury-gold/30 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all duration-300" />
                      {validationErrors.phone && (
                        <p className="text-sm text-red-400 mt-2 flex items-center">
                          <XCircleIcon className="h-4 w-4 mr-1" />
                          {validationErrors.phone}
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="notes" className="block text-luxury-gold font-medium text-sm uppercase tracking-wider mb-2">
                        Special Requests (Optional)
                      </label>
                      <textarea id="notes" name="notes" value={bookingDetails.notes} onChange={handleInputChange} rows={4} className="w-full px-6 py-4 bg-luxury-black-light/50 border-2 border-luxury-gold/30 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/20 transition-all duration-300 resize-none"></textarea>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button type="button" onClick={handlePrevStep} className="px-8 py-4 border-2 border-luxury-gold/50 rounded-lg text-luxury-cream font-bold hover:bg-luxury-gold/10 transition-all duration-300">
                      Back
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-4 rounded-lg font-bold transition-all duration-300 bg-gold-gradient text-luxury-black hover:shadow-gold hover:scale-105 border-2 border-luxury-gold hover:border-luxury-gold-light"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              </div>}
          </div>}
      </div>
    </div>;
};
export default ParlourBooking;
