import React from 'react';
import { CheckCircleIcon, AwardIcon, HeartIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
const AboutUs = () => {
  const team = [{
    name: 'Aneet Takur',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    description: 'With over 15 years in the beauty industry, Sarah founded Trendiva to make premium beauty accessible to everyone.'
  }, {
    name: 'Michael Chen',
    role: 'Head of Operations',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    description: 'Michael ensures our operations run smoothly and our customers receive the best service possible.'
  }, {
    name: 'Emily Rodriguez',
    role: 'Lead Beauty Specialist',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    description: 'Emily brings expert knowledge in skincare and makeup artistry to help our customers look and feel their best.'
  }];
  const values = [{
    icon: <CheckCircleIcon className="h-8 w-8 text-luxury-gold" />,
    title: 'Quality First',
    description: 'We source only the finest ingredients and work with trusted brands to ensure premium quality.'
  }, {
    icon: <AwardIcon className="h-8 w-8 text-luxury-gold" />,
    title: 'Customer Focused',
    description: 'Our customers are at the heart of everything we do. We listen, adapt, and continuously improve.'
  }, {
    icon: <AwardIcon className="h-8 w-8 text-luxury-gold" />,
    title: 'Expert Service',
    description: 'Our team of beauty professionals provides expert advice and personalized recommendations.'
  }, {
    icon: <HeartIcon className="h-8 w-8 text-luxury-gold" />,
    title: 'Passion Driven',
    description: 'We are passionate about beauty and helping our customers discover their unique style.'
  }];
  return <div className="bg-luxury-black text-luxury-cream">
      {/* Hero Section */}
      <section className="relative py-20 luxury-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl lg:text-6xl font-luxury font-bold text-luxury-cream mb-8 bg-gold-gradient bg-clip-text text-transparent">
              About Trendiva
            </h1>
            <p className="text-xl text-luxury-cream/80 max-w-3xl mx-auto leading-relaxed">
              We're passionate about helping you discover your unique beauty
              through premium cosmetics and professional services.
            </p>
          </div>
        </div>
      </section>
      {/* Our Story */}
      <section className="py-20 bg-luxury-black-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-luxury font-bold text-luxury-cream mb-8">
                Our Story
              </h2>
              <p className="text-luxury-cream/80 mb-6 leading-relaxed text-lg">
                Founded in 2020, Trendiva began as a small boutique with a big
                dream: to make premium beauty products and services accessible
                to everyone. What started as a passion project has grown into a
                trusted destination for beauty enthusiasts.
              </p>
              <p className="text-luxury-cream/80 mb-6 leading-relaxed text-lg">
                We believe that beauty is not just about looking good, but
                feeling confident and empowered. That's why we carefully curate
                our product selection and train our staff to provide
                personalized recommendations that suit each customer's unique
                needs.
              </p>
              <p className="text-luxury-cream/80 leading-relaxed text-lg">
                Today, we're proud to serve thousands of customers both online
                and in our parlour, helping them discover products and services
                that enhance their natural beauty and boost their confidence.
              </p>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Beauty products and tools" className="rounded-xl shadow-luxury border-2 border-luxury-gold/30" />
            </div>
          </div>
        </div>
      </section>
      {/* Our Values */}
      <section className="py-20 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-luxury font-bold text-luxury-cream mb-6">
              Our Values
            </h2>
            <p className="text-luxury-cream/80 max-w-2xl mx-auto text-lg leading-relaxed">
              These core values guide everything we do and shape the experience
              we create for our customers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => <div key={index} className="text-center group">
                <div className="flex justify-center mb-6">
                  <div className="bg-luxury-gold/20 p-4 rounded-full border-2 border-luxury-gold group-hover:bg-luxury-gold/30 transition-all duration-300">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-luxury font-bold text-luxury-cream mb-3 group-hover:text-luxury-gold transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-luxury-cream/80 leading-relaxed">{value.description}</p>
              </div>)}
          </div>
        </div>
      </section>
      {/* Our Team */}
      <section className="py-20 bg-luxury-black-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-luxury font-bold text-luxury-cream mb-6">
              Meet Our Team
            </h2>
            <p className="text-luxury-cream/80 max-w-2xl mx-auto text-lg leading-relaxed">
              Our passionate team of beauty experts is here to help you look and
              feel your best.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <img src={member.image} alt={member.name} className="w-48 h-48 rounded-full object-cover mx-auto shadow-luxury border-4 border-luxury-gold/30 group-hover:border-luxury-gold transition-all duration-300" />
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-luxury-gold/90 backdrop-blur-sm text-luxury-black px-4 py-1 rounded-full text-xs font-bold shadow-gold">
                    Premium Expert
                  </div>
                </div>
                <h3 className="text-xl font-luxury font-bold text-luxury-cream mb-2 group-hover:text-luxury-gold transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-luxury-gold font-medium mb-4 uppercase tracking-wider text-sm">{member.role}</p>
                <p className="text-luxury-cream/80 leading-relaxed">{member.description}</p>
              </div>)}
          </div>
        </div>
      </section>
      {/* Statistics */}
      <section className="py-20 luxury-gradient text-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-5xl lg:text-6xl font-luxury font-bold mb-3 text-luxury-gold group-hover:scale-110 transition-transform duration-300">10,000+</div>
              <div className="text-luxury-cream/80 font-medium uppercase tracking-wider text-sm">Happy Customers</div>
            </div>
            <div className="group">
              <div className="text-5xl lg:text-6xl font-luxury font-bold mb-3 text-luxury-gold group-hover:scale-110 transition-transform duration-300">500+</div>
              <div className="text-luxury-cream/80 font-medium uppercase tracking-wider text-sm">Premium Products</div>
            </div>
            <div className="group">
              <div className="text-5xl lg:text-6xl font-luxury font-bold mb-3 text-luxury-gold group-hover:scale-110 transition-transform duration-300">50+</div>
              <div className="text-luxury-cream/80 font-medium uppercase tracking-wider text-sm">Beauty Brands</div>
            </div>
            <div className="group">
              <div className="text-5xl lg:text-6xl font-luxury font-bold mb-3 text-luxury-gold group-hover:scale-110 transition-transform duration-300">4.9</div>
              <div className="text-luxury-cream/80 font-medium uppercase tracking-wider text-sm">Average Rating</div>
            </div>
          </div>
        </div>
      </section>
      {/* Call to Action */}
      <section className="py-20 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-luxury font-bold text-luxury-cream mb-6">
            Ready to Discover Your Beauty?
          </h2>
          <p className="text-luxury-cream/80 mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
            Join thousands of satisfied customers who trust Trendiva for their
            beauty needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/products" className="bg-gold-gradient text-luxury-black px-10 py-5 rounded-lg font-bold hover:shadow-gold transition-all duration-300 hover:scale-105 border-2 border-luxury-gold hover:border-luxury-gold-light text-center text-lg">
              Shop Products
            </Link>
            <Link to="/booking" className="border-2 border-luxury-gold text-luxury-gold px-10 py-5 rounded-lg font-bold hover:bg-luxury-gold/10 transition-all duration-300 text-center text-lg">
              Book Service
            </Link>
          </div>
        </div>
      </section>
    </div>;
};
export default AboutUs;