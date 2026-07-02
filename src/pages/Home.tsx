import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, StarIcon } from 'lucide-react';

interface Testimonial {
  _id: string;
  name: string;
  message: string;
  rating: number;
  image: string;
}

const Home = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const featuredProducts = [
    {
      id: 'glow-serum',
      name: 'Glow Serum',
      price: 2500,
      image: '/assets/images/glow-serum.jpg',
      rating: 4.9,
      category: 'Skincare'
    },
    {
      id: 'volume-mascara',
      name: 'Volume Mascara',
      price: 850,
      image: '/assets/images/volume-mascara.jpg',
      rating: 4.5,
      category: 'Eyes'
    },
    {
      id: 'radiance-foundation',
      name: 'Radiance Foundation',
      price: 2000,
      image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      category: 'Face'
    },
    {
      id: 'velvet-lipstick',
      name: 'Velvet Lipstick',
      price: 1200,
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.6,
      category: 'Lips'
    }
  ];

  const services = [
    {
      id: 1,
      name: 'Facial Treatment',
      description: 'Revitalize your skin with our premium facial treatments',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 1500
    },
    {
      id: 2,
      name: 'Hair Styling',
      description: 'Professional hair styling and treatment services',
      image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 2100
    },
    {
      id: 3,
      name: 'Manicure & Pedicure',
      description: 'Pamper your hands and feet with our deluxe treatments',
      image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 2200
    }
  ];

  // Fetch testimonials from API
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/testimonials');
        if (response.ok) {
          const data = await response.json();
          setTestimonials(data);
        }
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  return (
    <div className="bg-white text-gray-900">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[600px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1887&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-xl text-white">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Discover Your True Beauty
            </h1>
            <p className="text-xl mb-8">
              Premium cosmetics and beauty services to enhance your natural
              radiance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="bg-rose-400 text-white px-6 py-3 rounded-md hover:bg-rose-500 text-center"
              >
                Shop Now
              </Link>
              <Link
                to="/booking"
                className="bg-white text-rose-400 px-6 py-3 rounded-md hover:bg-gray-100 text-center"
              >
                Book Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Skincare', 'Makeup', 'Fragrance', 'Hair Care'].map((category, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={index === 0 ? '/assets/images/glow-serum.jpg' : `https://images.unsplash.com/photo-${[
                    '1573461180234-f8e7c1e5a69c',
                    '1522335789203-aabd1fc54bc9',
                    '1533562547689-8b9d60109e2e',
                    '1522337360788-8b13dec7c4a2'
                  ][index]}?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80`}
                  onError={(e) => {
                    if (navigator.onLine) {
                      e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
                    } else {
                      e.currentTarget.src = '/assets/images/glow-serum.jpg';
                    }
                  }}
                  alt={category}
                  onError={(e) => { e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4='; }}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
                  <div className="p-4 w-full">
                    <h3 className="text-white font-semibold text-lg">
                      {category}
                    </h3>
                    <Link
                      to={`/products?category=${category.toLowerCase()}`}
                      className="text-rose-300 flex items-center text-sm mt-1 group-hover:text-rose-400"
                    >
                      Shop Now <ArrowRightIcon className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <Link
              to="/products"
              className="text-rose-400 hover:text-rose-500 flex items-center"
            >
              View All <ArrowRightIcon className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/400x400?text=No+Image'; }}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-700">
                    {product.category}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-current'
                              : 'stroke-current fill-none'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 ml-1">{product.rating}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900">₹{product.price}</span>
                    <Link
                      to={`/products/${product.id}`}
                      className="bg-rose-400 text-white px-3 py-1 rounded-md text-sm hover:bg-rose-500"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beauty Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Beauty Services</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Experience professional beauty treatments from our skilled
              specialists. Book your appointment today.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map(service => (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={service.image}
                  alt={service.name}
                  onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/400x400?text=No+Image'; }}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-semibold text-xl mb-2">{service.name}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900">₹{service.price}</span>
                    <Link
                      to="/booking"
                      className="bg-rose-400 text-white px-4 py-2 rounded-md hover:bg-rose-500"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Hear from our satisfied customers about their experience with our products and services.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">Loading testimonials...</p>
            </div>
          ) : testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map(testimonial => (
                <div
                  key={testimonial._id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/50x50?text=No+Image'; }}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`h-4 w-4 ${
                              i < testimonial.rating
                                ? 'fill-current'
                                : 'stroke-current fill-none'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{testimonial.message}"</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No testimonials available yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
