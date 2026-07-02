import React, { useState } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon, ClockIcon } from 'lucide-react';
import { validateGmail, validateName, validateRequired, validateMinLength, validateForm, hasFormErrors } from '../../utils/validation';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
  const [touched, setTouched] = useState<{[key: string]: boolean}>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFieldBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));

    // Validate on blur
    const value = formData[field as keyof typeof formData];
    let validation;

    switch (field) {
      case 'name':
        validation = validateName(value);
        break;
      case 'email':
        validation = validateGmail(value);
        break;
      case 'subject':
        validation = validateRequired(value, 'Subject');
        break;
      case 'message':
        validation = validateMinLength(value, 10, 'Message');
        break;
      default:
        return;
    }

    if (!validation.isValid) {
      setFormErrors(prev => ({ ...prev, [field]: validation.message || '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const errors = validateForm(formData, {
      name: validateName,
      email: validateGmail,
      subject: (value) => validateRequired(value, 'Subject'),
      message: (value) => validateMinLength(value, 10, 'Message')
    });

    setFormErrors(errors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (hasFormErrors(errors)) {
      return;
    }

    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setFormErrors({});
    setTouched({});
  };

  return (
    <div className="bg-dark min-h-screen py-12 text-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-200 mb-4">Contact Us</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Have questions about our products or services? We're here to help!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-200 mb-6">Get in Touch</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <PhoneIcon className="h-6 w-6 text-primary mr-4" />
                  <div>
                    <p className="font-semibold text-gray-200">Phone</p>
                    <p className="text-gray-400">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MailIcon className="h-6 w-6 text-primary mr-4" />
                  <div>
                    <p className="font-semibold text-gray-200">Email</p>
                    <p className="text-gray-400">support@trendiva.com</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPinIcon className="h-6 w-6 text-primary mr-4" />
                  <div>
                    <p className="font-semibold text-gray-200">Address</p>
                    <p className="text-gray-400">123 Beauty Street<br />New York, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <ClockIcon className="h-6 w-6 text-primary mr-4" />
                  <div>
                    <p className="font-semibold text-gray-200">Business Hours</p>
                    <p className="text-gray-400">Mon-Fri: 9AM-6PM<br />Sat-Sun: 10AM-4PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-600">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Why Choose Trendiva?</h3>
              <ul className="space-y-2 text-gray-400">
                <li>• Premium quality cosmetics</li>
                <li>• Expert beauty consultations</li>
                <li>• Fast and reliable shipping</li>
                <li>• 30-day return policy</li>
                <li>• Professional beauty services</li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-md border border-gray-600">
            <h2 className="text-2xl font-bold text-gray-200 mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={() => handleFieldBlur('name')}
                  required
                  className={`w-full px-4 py-2 border rounded-md bg-gray-700 text-gray-200 focus:ring-primary focus:border-primary ${
                    formErrors.name && touched.name ? 'border-red-500' : 'border-gray-600'
                  }`}
                  placeholder="Your full name"
                />
                {formErrors.name && touched.name && (
                  <p className="text-red-400 text-sm mt-1">{formErrors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={() => handleFieldBlur('email')}
                  required
                  className={`w-full px-4 py-2 border rounded-md bg-gray-700 text-gray-200 focus:ring-primary focus:border-primary ${
                    formErrors.email && touched.email ? 'border-red-500' : 'border-gray-600'
                  }`}
                  placeholder="your@email.com"
                />
                {formErrors.email && touched.email && (
                  <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={() => handleFieldBlur('subject')}
                  required
                  className={`w-full px-4 py-2 border rounded-md bg-gray-700 text-gray-200 focus:ring-primary focus:border-primary ${
                    formErrors.subject && touched.subject ? 'border-red-500' : 'border-gray-600'
                  }`}
                  placeholder="How can we help you?"
                />
                {formErrors.subject && touched.subject && (
                  <p className="text-red-400 text-sm mt-1">{formErrors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={() => handleFieldBlur('message')}
                  required
                  rows={6}
                  className={`w-full px-4 py-2 border rounded-md bg-gray-700 text-gray-200 focus:ring-primary focus:border-primary ${
                    formErrors.message && touched.message ? 'border-red-500' : 'border-gray-600'
                  }`}
                  placeholder="Please describe your inquiry in detail..."
                />
                {formErrors.message && touched.message && (
                  <p className="text-red-400 text-sm mt-1">{formErrors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-3 px-6 rounded-md hover:bg-secondary transition-colors duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
