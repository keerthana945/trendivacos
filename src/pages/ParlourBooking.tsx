import React, { useState } from 'react';
import { Calendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useAuth } from '../context/AuthContext';
import { CheckIcon, ClockIcon, CalendarIcon } from 'lucide-react';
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
  const {
    isAuthenticated,
    user
  } = useAuth();
  const [date, setDate] = useState<Value>(new Date());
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
  const services: Service[] = [{
    id: 1,
    name: 'Facial Treatment',
    description: 'Revitalize your skin with our premium facial treatments tailored to your skin type.',
    duration: '60 min',
    price: 1000,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 2,
    name: 'Hair Styling',
    description: 'Professional hair styling and treatment services by our expert stylists.',
    duration: '45 min',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 3,
    name: 'Manicure & Pedicure',
    description: 'Pamper your hands and feet with our deluxe nail care treatments.',
    duration: '90 min',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 4,
    name: 'Full Body Massage',
    description: 'Relax and rejuvenate with our therapeutic full body massage.',
    duration: '75 min',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 5,
    name: 'Makeup Application',
    description: 'Professional makeup application for any occasion by our skilled artists.',
    duration: '60 min',
    price: 2900,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 6,
    name: 'Eyebrow Shaping',
    description: 'Expert eyebrow threading and shaping to enhance your facial features.',
    duration: '30 min',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1600443271879-bfa5507342b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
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
  };
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the booking data to the backend
    setTimeout(() => {
      setBookingConfirmed(true);
    }, 1500);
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
  return <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">Book a Parlour Service</h1>
        {/* Booking Progress */}
        <div className="mb-10">
          <div className="flex items-center justify-between">
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${bookingStep >= 1 ? 'bg-pink-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                1
              </div>
              <span className="text-sm mt-2">Select Service</span>
            </div>
            <div className={`flex-1 h-1 mx-2 ${bookingStep >= 2 ? 'bg-pink-600' : 'bg-gray-200'}`}></div>
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${bookingStep >= 2 ? 'bg-pink-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                2
              </div>
              <span className="text-sm mt-2">Choose Date & Time</span>
            </div>
            <div className={`flex-1 h-1 mx-2 ${bookingStep >= 3 ? 'bg-pink-600' : 'bg-gray-200'}`}></div>
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${bookingStep >= 3 ? 'bg-pink-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                3
              </div>
              <span className="text-sm mt-2">Confirm Booking</span>
            </div>
          </div>
        </div>
        {bookingConfirmed ? <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckIcon className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Booking Confirmed!
            </h2>
            <p className="text-gray-600 mb-6">
              Thank you for booking with Trendiva. We've sent a confirmation
              email with all the details.
            </p>
            <div className="bg-gray-50 p-6 rounded-md mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-500">Service</p>
                  <p className="font-medium">{selectedService?.name}</p>
                </div>
                <div>
                  <p className="text-gray-500">Date & Time</p>
                  <p className="font-medium">
                    {date instanceof Date && date.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
                    , {selectedTimeSlot?.time}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Duration</p>
                  <p className="font-medium">{selectedService?.duration}</p>
                </div>
                <div>
                  <p className="text-gray-500">Price</p>
                  <p className="font-medium">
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
          }} className="bg-pink-600 text-white px-6 py-3 rounded-md hover:bg-pink-700">
                Book Another Service
              </button>
            </div>
          </div> : <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Step 1: Select Service */}
            {bookingStep === 1 && <div className="p-6">
                <h2 className="text-2xl font-semibold mb-6">
                  Select a Service
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {services.map(service => <div key={service.id} onClick={() => setSelectedService(service)} className={`border rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${selectedService?.id === service.id ? 'border-pink-500 ring-2 ring-pink-200' : 'border-gray-200 hover:border-pink-300'}`}>
                      <div className="h-48 overflow-hidden">
                        <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-lg mb-1">
                          {service.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3">
                          {service.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center text-gray-500">
                            <ClockIcon className="h-4 w-4 mr-1" />
                            <span className="text-sm">{service.duration}</span>
                          </div>
                          <span className="font-bold text-gray-900">
                            ₹{service.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>)}
                </div>
                <div className="mt-8 flex justify-end">
                  <button onClick={handleNextStep} disabled={!selectedService} className={`px-6 py-3 rounded-md ${selectedService ? 'bg-pink-600 text-white hover:bg-pink-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}>
                    Continue to Date & Time
                  </button>
                </div>
              </div>}
            {/* Step 2: Choose Date & Time */}
            {bookingStep === 2 && <div className="p-6">
                <h2 className="text-2xl font-semibold mb-6">
                  Choose Date & Time
                </h2>
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Calendar */}
                  <div className="md:w-1/2">
                    <h3 className="text-lg font-medium mb-4">Select a Date</h3>
                    <div className="calendar-container">
                      <Calendar onChange={setDate} value={date} minDate={new Date()} className="rounded-md shadow-sm border border-gray-200" />
                    </div>
                  </div>
                  {/* Time Slots */}
                  <div className="md:w-1/2">
                    <h3 className="text-lg font-medium mb-4">Select a Time</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {timeSlots.map(slot => <button key={slot.id} onClick={() => setSelectedTimeSlot(slot)} disabled={!slot.available} className={`px-4 py-3 rounded-md border text-center ${!slot.available ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' : selectedTimeSlot?.id === slot.id ? 'bg-pink-50 border-pink-500 text-pink-700' : 'border-gray-200 hover:border-pink-300'}`}>
                          {slot.time}
                        </button>)}
                    </div>
                    {!selectedTimeSlot && <p className="text-gray-500 mt-4 text-sm">
                        Please select an available time slot.
                      </p>}
                  </div>
                </div>
                <div className="mt-8 flex justify-between">
                  <button onClick={handlePrevStep} className="px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-50">
                    Back
                  </button>
                  <button onClick={handleNextStep} disabled={!selectedTimeSlot} className={`px-6 py-3 rounded-md ${selectedTimeSlot ? 'bg-pink-600 text-white hover:bg-pink-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}>
                    Continue to Confirm
                  </button>
                </div>
              </div>}
            {/* Step 3: Confirm Booking */}
            {bookingStep === 3 && <div className="p-6">
                <h2 className="text-2xl font-semibold mb-6">
                  Confirm Your Booking
                </h2>
                <div className="bg-gray-50 p-6 rounded-md mb-8">
                  <h3 className="font-medium text-lg mb-4">Booking Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <div className="bg-pink-100 p-2 rounded-full mr-3">
                        <CalendarIcon className="h-5 w-5 text-pink-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Date</p>
                        <p className="font-medium">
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
                      <div className="bg-pink-100 p-2 rounded-full mr-3">
                        <ClockIcon className="h-5 w-5 text-pink-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Time</p>
                        <p className="font-medium">{selectedTimeSlot?.time}</p>
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-500">Service</p>
                      <div className="flex items-center mt-1">
                        <img src={selectedService?.image} alt={selectedService?.name} className="w-12 h-12 rounded-md object-cover mr-3" />
                        <div>
                          <p className="font-medium">{selectedService?.name}</p>
                          <div className="flex items-center mt-1">
                            <span className="text-sm text-gray-500 mr-3">
                              {selectedService?.duration}
                            </span>
                            <span className="font-bold">
                              ₹{selectedService?.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <form onSubmit={handleBookingSubmit}>
                  <h3 className="font-medium text-lg mb-4">Your Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                      </label>
                      <input type="text" id="name" name="name" value={bookingDetails.name} onChange={handleInputChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input type="email" id="email" name="email" value={bookingDetails.email} onChange={handleInputChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <input type="tel" id="phone" name="phone" value={bookingDetails.phone} onChange={handleInputChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                        Special Requests (Optional)
                      </label>
                      <textarea id="notes" name="notes" value={bookingDetails.notes} onChange={handleInputChange} rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500"></textarea>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button type="button" onClick={handlePrevStep} className="px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-50">
                      Back
                    </button>
                    <button type="submit" className="bg-pink-600 text-white px-6 py-3 rounded-md hover:bg-pink-700">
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