import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRightIcon, StarIcon, CrownIcon } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { apiUrl, productImages, missingProductImage, productImageUrl, productImageError } from '../../utils/api';

const Home = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [featuredProducts, setFeaturedProducts] = React.useState<any[]>([]);

  // Fetch featured products from backend
  React.useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await fetch(apiUrl('/api/products?limit=4&featured=true'));
        const data = await response.json();
        if (data.products && data.products.length > 0) {
          const formattedProducts = data.products.map((p: any) => ({
            id: p._id,
            name: p.name,
            price: Number(p.price),
            image: productImages(p.images)[0] || missingProductImage,
            rating: Number(p.rating),
            category: p.category,
          }));
          setFeaturedProducts(formattedProducts);
        } else {
          // Fallback to hardcoded data if no featured products
          setFeaturedProducts([
            {
              id: 1,
              name: 'Radiance Foundation',
              price: 599,
              image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              rating: 4.8,
              category: 'Face',
            },
            {
              id: 2,
              name: 'Velvet Lipstick',
              price: 400,
              image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              rating: 4.6,
              category: 'Lips',
            },
            {
              id: 3,
              name: 'Glow Serum',
              price: 900,
              image: 'https://m.media-amazon.com/images/I/71-dAcZZ2uL.jpg',
              rating: 4.9,
              category: 'Skincare',
            },
            {
              id: 4,
              name: 'Volume Mascara',
              price: 350,
              image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSDD664E1eO7YYG2KnkkU57pfmgY0j1P_OA3V-al-NKYPUC-gWlutnRxe0PuDcCeTgo4QWYy2zaNUD6f7Lkd6BApRta-LjrRpQ2oUewAeLkmELODicqc7aCWw',
              rating: 4.7,
              category: 'Eyes',
            },
          ]);
        }
      } catch (error) {
        console.error('Error fetching featured products:', error);
        // Fallback to hardcoded data
        setFeaturedProducts([
          {
            id: 1,
            name: 'Radiance Foundation',
            price: 599,
            image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            rating: 4.8,
            category: 'Face',
          },
          {
            id: 2,
            name: 'Velvet Lipstick',
            price: 400,
            image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            rating: 4.6,
            category: 'Lips',
          },
          {
            id: 3,
            name: 'Glow Serum',
            price: 900,
            image: 'https://m.media-amazon.com/images/I/71-dAcZZ2uL.jpg',
            rating: 4.9,
            category: 'Skincare',
          },
          {
            id: 4,
            name: 'Volume Mascara',
            price: 350,
            image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSDD664E1eO7YYG2KnkkU57pfmgY0j1P_OA3V-al-NKYPUC-gWlutnRxe0PuDcCeTgo4QWYy2zaNUD6f7Lkd6BApRta-LjrRpQ2oUewAeLkmELODicqc7aCWw',
            rating: 4.7,
            category: 'Eyes',
          },
        ]);
      }
    };
    fetchFeaturedProducts();
  }, []);

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  };

  const services = [
    {
      id: 1,
      name: 'Facial Treatment',
      description: 'Revitalize your skin with our premium facial treatments',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 2000,
    },
    {
      id: 2,
      name: 'Hair Styling',
      description: 'Professional hair styling and treatment services',
      image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 3500,
    },
    {
      id: 3,
      name: 'Manicure & Pedicure',
      description: 'Pamper your hands and feet with our deluxe treatments',
      image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 1500,
    },
  ];

  return (
    <div className="bg-luxury-black text-luxury-cream">
      {/* Hero Section */}
      <section className="relative bg-luxury-gradient h-[700px] overflow-hidden">
        {/* Luxury background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 border-2 border-luxury-gold/20 rounded-full animate-luxury-pulse"></div>
          <div className="absolute top-40 right-32 w-48 h-48 border border-luxury-gold/30 rounded-full"></div>
          <div className="absolute bottom-32 left-1/3 w-32 h-32 border border-luxury-gold/25 rounded-full"></div>
        </div>

        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1887&q=80')",
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-luxury-cream max-w-2xl">
            <div className="mb-6">
              <span className="inline-block bg-luxury-gold/20 text-luxury-gold px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider border border-luxury-gold/30">
                Premium Luxury Experience
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-luxury font-bold mb-6 leading-tight">
              Discover Your
              <span className="block bg-gold-gradient bg-clip-text text-transparent">
                True Beauty
              </span>
            </h1>
            <p className="text-xl lg:text-2xl mb-10 text-luxury-cream/90 leading-relaxed font-medium">
              Indulge in premium cosmetics and beauty services crafted to enhance your natural radiance with unparalleled luxury.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link
                to="/products"
                className="bg-gold-gradient text-luxury-black px-8 py-4 rounded-lg font-bold text-lg hover:shadow-gold transition-all duration-300 hover:scale-105 text-center border-2 border-luxury-gold hover:border-luxury-gold-light"
              >
                Shop Premium Collection
              </Link>
              <Link
                to="/booking"
                className="bg-luxury-black-light text-luxury-cream px-8 py-4 rounded-lg font-bold text-lg hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300 hover:scale-105 text-center border-2 border-luxury-gold/50 hover:border-luxury-gold"
              >
                Book Luxury Service
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-10 right-10 text-luxury-gold/30">
          <CrownIcon className="h-16 w-16" />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-luxury-black-light relative">
        <div className="absolute inset-0 bg-luxury-gradient opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-luxury font-bold mb-4 bg-gold-gradient bg-clip-text text-transparent">
              Shop by Category
            </h2>
            <p className="text-luxury-cream/70 text-lg max-w-2xl mx-auto">
              Discover our curated collection of premium beauty products
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Face',
                image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=500&fit=crop',
                description: 'Foundation & Makeup'
              },
              {
                name: 'Lips',
                image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=500&h=500&fit=crop',
                description: 'Lipsticks & Glosses'
              },
              {
                name: 'Skincare',
                image: 'https://www.bellobello.my/wp-content/uploads/2022/08/boldlipessentials-2.jpg',
                description: 'Premium Care Products'
              }
            ].map((category, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-luxury hover-luxury cursor-pointer border-2 border-luxury-gold/30 hover:border-luxury-gold"
              >
                <div className="relative h-80">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/50 to-transparent"></div>
                  <div className="absolute inset-0 flex items-end p-8">
                    <div className="w-full">
                      <h3 className="text-luxury-cream font-luxury font-bold text-2xl mb-2 group-hover:text-luxury-gold transition-colors duration-300">
                        {category.name}
                      </h3>
                      <p className="text-luxury-cream/80 text-sm mb-4 font-medium">
                        {category.description}
                      </p>
                      <Link
                        to={`/products?category=${category.name.toLowerCase()}`}
                        className="inline-flex items-center text-luxury-gold hover:text-luxury-gold-light font-bold text-lg group-hover:translate-x-2 transition-all duration-300"
                      >
                        Shop Collection
                        <ArrowRightIcon className="h-5 w-5 ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-16">
            <div>
              <h2 className="text-4xl lg:text-5xl font-luxury font-bold mb-2 bg-gold-gradient bg-clip-text text-transparent">
                Featured Products
              </h2>
              <p className="text-luxury-cream/70 text-lg">
                Handpicked luxury items for the discerning beauty enthusiast
              </p>
            </div>
            <Link
              to="/products"
              className="bg-luxury-gold/10 hover:bg-luxury-gold/20 text-luxury-gold px-6 py-3 rounded-lg font-bold flex items-center transition-all duration-300 hover:scale-105 border border-luxury-gold/30 hover:border-luxury-gold"
            >
              View All Collection
              <ArrowRightIcon className="h-5 w-5 ml-2" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="luxury-gradient rounded-xl shadow-luxury overflow-hidden hover-luxury cursor-pointer transform transition-all duration-500 border-2 border-luxury-gold/30 hover:border-luxury-gold group"
                onClick={() => navigate(`/products/${product.id}`)}
              >
                <div className="relative">
                  <img
                    src={productImageUrl(product.image)} onError={productImageError}
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-luxury-gold/90 backdrop-blur-sm text-luxury-black px-3 py-1 rounded-full text-xs font-bold shadow-gold">
                    {product.category}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6 bg-luxury-black-light">
                  <h3 className="font-heading font-bold text-xl mb-2 text-luxury-cream group-hover:text-luxury-gold transition-colors duration-300">
                    {product.name}
                  </h3>
                  <div className="flex items-center mb-3">
                    <div className="flex text-luxury-gold">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className={`h-4 w-4 transition-all duration-300 ${
                            i < Math.floor(product.rating)
                              ? 'fill-current text-luxury-gold'
                              : 'stroke-current fill-none text-luxury-silver'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-luxury-cream/80 ml-2 font-medium">
                      {product.rating.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-2xl font-luxury font-bold text-luxury-gold">
                        ₹{product.price}
                      </span>
                      <span className="text-xs text-luxury-cream/60 uppercase tracking-wider">
                        Premium Price
                      </span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                      className="bg-gold-gradient text-luxury-black px-4 py-3 rounded-lg font-bold text-sm hover:shadow-gold transition-all duration-300 flex items-center border-2 border-luxury-gold hover:border-luxury-gold-light"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beauty Services */}
      <section className="py-20 bg-luxury-black-light relative">
        <div className="absolute inset-0 bg-luxury-gradient opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-luxury font-bold mb-4 bg-gold-gradient bg-clip-text text-transparent">
              Luxury Beauty Services
            </h2>
            <p className="text-luxury-cream/70 text-lg max-w-3xl mx-auto">
              Experience professional beauty treatments from our skilled specialists in an atmosphere of pure luxury
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="luxury-gradient rounded-xl shadow-luxury overflow-hidden hover-luxury cursor-pointer transform transition-all duration-500 border-2 border-luxury-gold/30 hover:border-luxury-gold group"
              >
                <div className="relative">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-luxury-black/40 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-luxury-gold/90 backdrop-blur-sm text-luxury-black px-3 py-1 rounded-full text-xs font-bold shadow-gold">
                    Premium
                  </div>
                </div>
                <div className="p-8 bg-luxury-black-light">
                  <h3 className="font-luxury font-bold text-2xl mb-3 text-luxury-cream group-hover:text-luxury-gold transition-colors duration-300">
                    {service.name}
                  </h3>
                  <p className="text-luxury-cream/80 mb-6 leading-relaxed font-medium">
                    {service.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-3xl font-luxury font-bold text-luxury-gold">
                        ₹{service.price}
                      </span>
                      <span className="text-xs text-luxury-cream/60 uppercase tracking-wider">
                        Luxury Treatment
                      </span>
                    </div>
                    <Link
                      to="/booking"
                      className="bg-gold-gradient text-luxury-black px-6 py-3 rounded-lg font-bold hover:shadow-gold transition-all duration-300 hover:scale-105 border-2 border-luxury-gold hover:border-luxury-gold-light"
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
    </div>
  );
};

export default Home;
