import React from 'react';
import { Link } from 'react-router-dom';
import { MapPinIcon, PhoneIcon, MailIcon } from 'lucide-react';

const AboutUs = () => {
  const team = [
    {
      name: 'Sarah Johnson',
      position: 'Founder & CEO',
      bio: 'Sarah founded Trendiva with a vision to create high-quality, cruelty-free cosmetics that empower everyone to feel beautiful and confident.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Michael Chen',
      position: 'Head of Product Development',
      bio: 'With over 15 years of experience in cosmetic chemistry, Michael leads our product development team to create innovative and effective formulations.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Emma Williams',
      position: 'Beauty Specialist',
      bio: 'Emma is our senior beauty specialist with expertise in skincare and makeup applications. She helps develop our salon services and training programs.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'David Rodriguez',
      position: 'Marketing Director',
      bio: 'David brings a creative approach to our marketing strategies, focusing on building authentic connections with our community of beauty enthusiasts.',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[400px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1900&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              About Trendiva
            </h1>
            <p className="text-xl">
              Crafting beauty products with passion and purpose since 2010.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-burgundy">Our Story</h2>
              <p className="text-gray-300 mb-4">
                Trendiva was born out of a passion for beauty and a commitment
                to quality. Founded in 2010 by Sarah Johnson, our journey began
                in a small boutique in downtown that has since grown into a
                beloved beauty destination.
              </p>
              <p className="text-gray-300 mb-4">
                What sets us apart is our dedication to creating products that
                not only enhance your natural beauty but also care for your
                skin. We believe that beauty should be inclusive, empowering,
                and accessible to everyone.
              </p>
              <p className="text-gray-300 mb-6">
                Our commitment to sustainability drives everything we do. From
                responsibly sourced ingredients to eco-friendly packaging, we're
                constantly working to minimize our environmental footprint while
                maximizing the effectiveness of our products.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="bg-burgundy text-white px-6 py-3 rounded-md hover:bg-[#660018] text-center transition-colors duration-300"
                >
                  Shop Products
                </Link>
                <Link
                  to="/booking"
                  className="bg-white text-burgundy px-6 py-3 rounded-md hover:bg-gray-100 text-center border border-burgundy transition-colors duration-300"
                >
                  Book Services
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1629198735660-e39ea93f5c18?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Trendiva store"
                className="rounded-lg h-64 w-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Cosmetics production"
                className="rounded-lg h-64 w-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1599309329365-0a9ed45a1da3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Beauty products"
                className="rounded-lg h-64 w-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                alt="Beauty salon"
                className="rounded-lg h-64 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-burgundy">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Quality',
                description:
                  'We use only the finest ingredients and rigorous testing to ensure our products meet the highest standards.',
                icon: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
              },
              {
                title: 'Sustainability',
                description:
                  'Our commitment to the planet means eco-friendly practices throughout our production and packaging.',
                icon: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
              },
              {
                title: 'Inclusivity',
                description:
                  'Beauty is for everyone. We create products that celebrate diversity and enhance natural beauty.',
                icon: 'https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
              }
            ].map((value, index) => (
              <div
                key={index}
                className="bg-black p-6 rounded-lg shadow-md border border-burgundy"
              >
                <div className="h-48 mb-4 overflow-hidden rounded-md">
                  <img
                    src={value.icon}
                    alt={value.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-burgundy">
                  {value.title}
                </h3>
                <p className="text-gray-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-burgundy">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-lg shadow-md overflow-hidden border border-burgundy"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-1 text-white">
                    {member.name}
                  </h3>
                  <p className="text-burgundy text-sm mb-3">
                    {member.position}
                  </p>
                  <p className="text-gray-300 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-burgundy">
                Get in Touch
              </h2>
              <p className="text-gray-300 mb-8">
                We'd love to hear from you! Whether you have a question about
                our products, services, or anything else, our team is ready to
                answer all your questions.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-burgundy p-2 rounded-full mr-3">
                    <MapPinIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium">Visit Us</h3>
                    <p className="text-gray-300">
                      123 Beauty Lane, Cosmetic City, CC 12345
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-burgundy p-2 rounded-full mr-3">
                    <PhoneIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium">Call Us</h3>
                    <p className="text-gray-300">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-burgundy p-2 rounded-full mr-3">
                    <MailIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium">Email Us</h3>
                    <p className="text-gray-300">info@trendiva.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form className="bg-black p-6 rounded-lg shadow-md border border-burgundy">
                <h3 className="text-xl font-semibold mb-6 text-burgundy">
                  Send us a message
                </h3>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-300 mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 border border-gray-600 rounded-md bg-gray-800 text-white focus:ring-burgundy focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-300 mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 border border-gray-600 rounded-md bg-gray-800 text-white focus:ring-burgundy focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-300 mb-1"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      className="w-full px-4 py-2 border border-gray-600 rounded-md bg-gray-800 text-white focus:ring-burgundy focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-300 mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-600 rounded-md bg-gray-800 text-white focus:ring-burgundy focus:border-burgundy"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-burgundy text-white px-6 py-3 rounded-md hover:bg-[#660018]"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
