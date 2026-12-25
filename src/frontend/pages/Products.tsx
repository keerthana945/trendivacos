import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductDetail from './ProductDetail';
import { SearchIcon, FilterIcon, XIcon, X } from 'lucide-react';
import { apiUrl, productImages, missingProductImage } from '../../utils/api';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 4000]);
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Helper to format price
  const formatPrice = (price: number) => `₹${price}`;

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(apiUrl('/api/products'));
        if (!response.ok) throw new Error('Unable to load products');
        const data = await response.json();
        const remaining = await Promise.all(Array.from({length: Math.max(0, data.pages - 1)}, async (_, index) => {
          const next = await fetch(apiUrl(`/api/products?page=${index + 2}`));
          if (!next.ok) throw new Error('Unable to load product page');
          return (await next.json()).products;
        }));
        const formattedProducts: Product[] = [...data.products, ...remaining.flat()].map((p: any) => ({
          id: p._id,
          name: p.name,
          price: Number(p.price),
          image: productImages(p.images)[0] || missingProductImage,
          rating: Number(p.rating),
          category: p.category,
          isNew: p.isNew,
          isFeatured: p.isFeatured
        }));
        setProducts(formattedProducts);
        setFilteredProducts(formattedProducts);
        setCategories(Array.from(new Set(formattedProducts.map(p => p.category))));
      } catch (error) {
        console.error('Error fetching products:', error);
        // Fallback to hardcoded data if API fails
        const fallbackData: Product[] = [
          // FACE MAKEUP
          { id: '1', name: 'Radiance Foundation', price: 2000, image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.8, category: 'Face', isFeatured: true },
          { id: '2', name: 'Bronze Glow Bronzer', price: 1800, image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.6, category: 'Face', isNew: true },
          { id: '3', name: 'Diamond Highlighter', price: 2200, image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.7, category: 'Face', isFeatured: true },
          { id: '4', name: 'Setting Powder', price: 1200, image: '/assets/images/setting-powder.jpg', rating: 4.5, category: 'Face' },

          // EYE MAKEUP
          { id: '5', name: 'Mate Eyeshadow Palette', price: 999, image: 'https://tse3.mm.bing.net/th/id/OIP.Wg4U1a2820sgotFe_MdMDgHaEK?pid=Api&P=0&h=180', rating: 4.7, category: 'Eyes', isNew: true },
          { id: '6', name: 'Volume Mascara', price: 850, image: '/assets/images/volume-mascara.jpg', rating: 4.5, category: 'Eyes' },
          { id: '7', name: 'Waterproof Eyeliner', price: 400, image: '/assets/images/waterproof-eyeliner.jpg', rating: 4.4, category: 'Eyes' },
          { id: '8', name: 'Brow Perfect Pencil', price: 600, image: '/assets/images/brow-perfect-pencil.jpg', rating: 4.3, category: 'Eyes', isNew: true },

          // LIP MAKEUP
          { id: '9', name: 'Velvet Lipstick', price: 1200, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.6, category: 'Lips', isNew: true },
          { id: '10', name: 'Plush Lip Gloss', price: 800, image: '/assets/images/plush-lip-gloss.jpg', rating: 4.4, category: 'Lips' },
          { id: '11', name: 'Nude Lip Liner', price: 500, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.2, category: 'Lips' },

          // SKINCARE
          { id: '12', name: 'Gentle Cleanser', price: 1400, image: '/assets/images/gentle-cleanser.jpg', rating: 4.6, category: 'Skincare' },
          { id: '13', name: 'Hydrating Toner', price: 1900, image: 'https://tse2.mm.bing.net/th/id/OIP.eywc2xW7HOLJzVcZfEvvKQHaHa?pid=Api&P=0&h=180', rating: 4.9, category: 'Skincare', isFeatured: true },
          { id: '14', name: 'Daily Moisturizer', price: 1600, image: 'https://images.unsplash.com/photo-1570194065650-d99fb4abbd90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.7, category: 'Skincare' },
          { id: '15', name: 'Glow Serum', price: 2500, image: '/assets/images/glow-serum.jpg', rating: 4.9, category: 'Skincare', isFeatured: true },
          { id: '16', name: 'SPF 50 Sunscreen', price: 1800, image: '/assets/images/spf-50-sunscreen.jpg', rating: 4.8, category: 'Skincare', isNew: true },
          { id: '17', name: 'Overnight Mask', price: 2200, image: 'https://images.unsplash.com/photo-1567721913486-6585f069b332?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.5, category: 'Skincare' },

          // HAIR CARE
          { id: '18', name: 'Silk Shampoo', price: 1400, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.6, category: 'Hair Care', isNew: true },
          { id: '19', name: 'Nourish Conditioner', price: 1500, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.7, category: 'Hair Care' },
          { id: '20', name: 'Heat Protect Spray', price: 1200, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.4, category: 'Hair Care' },

          // BODY CARE
          { id: '21', name: 'Luxury Body Lotion', price: 1600, image: 'C:\\Users\\keert\\Downloads\\arrangement-with-salt-soap-wooden-table.jpg', rating: 4.5, category: 'Body Care' },

          // FRAGRANCE
          { id: '22', name: 'Floral Eau de Parfum', price: 2800, image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.8, category: 'Fragrance', isFeatured: true },
          { id: '23', name: 'Body Mist', price: 1200, image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.3, category: 'Fragrance' },

          // TOOLS & ACCESSORIES
          { id: '24', name: 'Beauty Blender', price: 800, image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.5, category: 'Tools' },

          // SERVICES
          { id: '26', name: 'Facial Treatment', price: 1500, image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.8, category: 'Services', isFeatured: true },
          { id: '27', name: 'Manicure & Pedicure', price: 2200, image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.6, category: 'Services' }
        ];
        setProducts(fallbackData);
        setFilteredProducts(fallbackData);
        setCategories(Array.from(new Set(fallbackData.map(p => p.category))));
      }
    };
    fetchProducts();
  }, []);


  // Set initial category from URL params
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  // Apply filters
  useEffect(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(searchLower) ||
          p.category.toLowerCase().includes(searchLower)
      );
    }

    result = result.filter(
      p => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    setFilteredProducts(result);
  }, [selectedCategory, searchTerm, priceRange, products]);

  const clearFilters = () => {
    setSelectedCategory('');
    setSearchTerm('');
    setPriceRange([0, 4000]);
    // Clear URL params
    window.history.replaceState(null, '', '/products');
  };

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
  };

  const handleBackToProducts = () => {
    setSelectedProductId(null);
  };

  return (
    <div className="bg-pink-50 min-h-screen">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[300px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=1887&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Our Products
            </h1>
            <p className="text-xl text-gray-100">
              Discover premium cosmetics and beauty products for every skin type.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div className="relative w-full md:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-pink-300 rounded-md w-full md:w-80 focus:ring-pink-500 focus:border-pink-500 bg-white"
            />
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center space-x-2 bg-white px-4 py-2 border border-pink-300 rounded-md hover:bg-pink-50"
            >
              <FilterIcon className="h-5 w-5 text-white-600" />
              <span>Filters</span>
            </button>
            {(selectedCategory || searchTerm || priceRange[0] > 0 || priceRange[1] < 4000) && (
              <button
                onClick={clearFilters}
                className="text-pink-600 hover:text-pink-800 flex items-center"
              >
                <XIcon className="h-4 w-4 mr-1" /> Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Filter Panel */}
        {isFilterOpen && (
          <div className="bg-white p-6 mb-6 rounded-md shadow-md border border-pink-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Categories */}
              <div>
                <h3 className="font-medium mb-3">Categories</h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input
                      id="all-categories"
                      type="radio"
                      name="category"
                      checked={selectedCategory === ''}
                      onChange={() => setSelectedCategory('')}
                      className="h-4 w-4 text-pink-600 focus:ring-pink-500"
                    />
                    <label htmlFor="all-categories" className="ml-2 text-gray-700">
                      All Categories
                    </label>
                  </div>
                  {categories.map(category => (
                    <div key={category} className="flex items-center">
                      <input
                        id={`category-${category}`}
                        type="radio"
                        name="category"
                        checked={selectedCategory.toLowerCase() === category.toLowerCase()}
                        onChange={() => setSelectedCategory(category)}
                        className="h-4 w-4 text-pink-600 focus:ring-pink-500"
                      />
                      <label htmlFor={`category-${category}`} className="ml-2 text-gray-700">
                        {category}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-medium mb-3">Price Range</h3>
                <div>
                  <input
                    type="range"
                    min="0"
                    max="4000"
                    value={priceRange[1]}
                    onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>{formatPrice(priceRange[0])}</span>
                    <span>{formatPrice(priceRange[1])}</span>
                  </div>
                </div>
              </div>

              {/* Sort By */}
              <div>
                <h3 className="font-medium mb-3">Sort By</h3>
                <select
                  className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  onChange={e => {
                    const value = e.target.value;
                    let sortedProducts = [...filteredProducts];
                    switch (value) {
                      case 'price-low':
                        sortedProducts.sort((a, b) => a.price - b.price);
                        break;
                      case 'price-high':
                        sortedProducts.sort((a, b) => b.price - a.price);
                        break;
                      case 'rating':
                        sortedProducts.sort((a, b) => b.rating - a.rating);
                        break;
                      default:
                        break;
                    }
                    setFilteredProducts(sortedProducts);
                  }}
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Product Count */}
        <p className="text-gray-600 mb-6">
          Showing {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'product' : 'products'}
        </p>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price} // inside ProductCard, make sure to format as ₹
                image={product.image}
                rating={product.rating}
                category={product.category}
                isNew={product.isNew}
                isFeatured={product.isFeatured}
                onClick={() => handleProductClick(product.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            <button
              onClick={clearFilters}
              className="mt-4 bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Product Detail */}
        {selectedProductId && (
          <div className="mt-8">
            <ProductDetail productId={selectedProductId} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
