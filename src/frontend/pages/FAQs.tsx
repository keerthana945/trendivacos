import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';

const FAQs = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I place an order?",
      answer: "To place an order, browse our products, add items to your cart, and proceed to checkout. You'll need to create an account or login, then enter your shipping and payment information."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and other secure payment methods. All transactions are encrypted and secure."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping typically takes 3-5 business days within the US. Express shipping (1-2 business days) is available for an additional fee. International shipping times vary by location."
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by destination. You can view exact rates during checkout."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for unused items in their original packaging. Simply contact our customer service team to initiate a return. Return shipping costs may apply."
    },
    {
      question: "Are your products cruelty-free?",
      answer: "Yes, all Trendiva products are cruelty-free and not tested on animals. We are committed to ethical beauty practices."
    },
    {
      question: "How do I book a beauty service?",
      answer: "You can book beauty services through our Parlour Booking page. Select your preferred service, date, and time, then complete the booking process."
    },
    {
      question: "Do you offer product samples?",
      answer: "We occasionally include product samples with orders. You can also purchase travel-sized versions of many products."
    },
    {
      question: "How do I track my order?",
      answer: "Once your order ships, you'll receive a tracking number via email. You can also check your order status by logging into your account."
    },
    {
      question: "Are your products suitable for sensitive skin?",
      answer: "Many of our products are formulated for sensitive skin. We recommend checking individual product descriptions and ingredients. If you have concerns, please consult with a dermatologist."
    }
  ];

  return (
    <div className="bg-dark min-h-screen py-12 text-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-200 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-400">
            Find answers to common questions about our products and services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-gray-800 rounded-lg shadow-md border border-gray-600">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
              >
                <span className="text-lg font-medium text-gray-200">{faq.question}</span>
                {openFAQ === index ? (
                  <ChevronUpIcon className="h-5 w-5 text-gray-400" />
                ) : (
                  <ChevronDownIcon className="h-5 w-5 text-gray-400" />
                )}
              </button>
              {openFAQ === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-200 mb-2">Still have questions?</h2>
            <p className="text-gray-400 mb-4">
              Can't find the answer you're looking for? Our customer service team is here to help.
            </p>
            <a
              href="/contact"
              className="inline-block bg-primary text-white px-6 py-3 rounded-md hover:bg-secondary transition-colors duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
