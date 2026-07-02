import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { SearchIcon, FilterIcon, XIcon } from 'lucide-react';
interface Product {
  _id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
  rating: number;
  category?: string;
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
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        const productsData: Product[] = data.products || data; // Handle pagination response
        setProducts(productsData);
        setFilteredProducts(productsData);
        // Extract unique categories (normalized to lowercase for consistency)
        const uniqueCategories = Array.from(new Set(productsData.map(product => product.category?.toLowerCase()).filter(Boolean))) as string[];
        setCategories(uniqueCategories);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Set category from URL query parameter
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam.toLowerCase());
    }
  }, [searchParams]);
  // Apply filters
  useEffect(() => {
    let result = [...products];
    // Apply category filter
    if (selectedCategory) {
      result = result.filter(product => product.category?.toLowerCase() === selectedCategory);
    }
    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(product => product.name.toLowerCase().includes(searchLower) || (product.category && product.category.toLowerCase().includes(searchLower)));
    }
    // Apply price filter
    result = result.filter(product => product.price >= priceRange[0] && product.price <= priceRange[1]);
    setFilteredProducts(result);
  }, [selectedCategory, searchTerm, priceRange, products]);
  const clearFilters = () => {
    setSelectedCategory('');
    setSearchTerm('');
    setPriceRange([0, 5000]);
  };
  return <div className="bg-dark min-h-screen text-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8 text-luxury-gold font-luxury">Our Products</h1>
        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div className="relative w-full md:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input type="text" placeholder="Search products..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 border border-luxury-gold/30 rounded-md w-full md:w-80 bg-luxury-black-light text-luxury-cream focus:ring-luxury-gold focus:border-luxury-gold" />
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="flex items-center space-x-2 bg-luxury-gold px-4 py-2 border border-luxury-gold-light rounded-md hover:bg-luxury-gold-light text-luxury-black font-semibold transition-all duration-300 hover:scale-105">
              <FilterIcon className="h-5 w-5 text-gray-200" />
              <span>Filters</span>
            </button>
            {(selectedCategory || searchTerm || priceRange[0] !== 0 || priceRange[1] !== 5000) && (
              <button onClick={clearFilters} className="text-luxury-gold hover:text-luxury-gold-light flex items-center transition-all duration-300">
                <XIcon className="h-4 w-4 mr-1" /> Clear Filters
              </button>
            )}
          </div>
        </div>
        {/* Filter Panel */}
        {isFilterOpen && <div className="bg-gray-800 p-6 mb-6 rounded-md shadow-md border border-gray-600">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Category Filter */}
              <div>
                <h3 className="font-medium mb-3 text-gray-200">Categories</h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input id="all-categories" type="radio" name="category" checked={selectedCategory === ''} onChange={() => setSelectedCategory('')} className="h-4 w-4 text-luxury-gold focus:ring-luxury-gold" />
                    <label htmlFor="all-categories" className="ml-2 text-gray-300">
                      All Categories
                    </label>
                  </div>
                  {categories.map(category => <div key={category} className="flex items-center">
                      <input id={`category-${category}`} type="radio" name="category" checked={selectedCategory === category} onChange={() => setSelectedCategory(category)} className="h-4 w-4 text-luxury-gold focus:ring-luxury-gold" />
                      <label htmlFor={`category-${category}`} className="ml-2 text-gray-300">
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </label>
                    </div>)}
                </div>
              </div>
              {/* Price Range Filter */}
              <div>
                <h3 className="font-medium mb-3 text-gray-200">Price Range</h3>
                <div className="space-y-4">
                  <div>
                    <input type="range" min="0" max="5000" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])} className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer" />
                    <div className="flex justify-between text-sm text-gray-400 mt-1">
                      <span>₹{priceRange[0]}</span>
                      <span>₹{priceRange[1]}</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Sorting Options */}
              <div>
                <h3 className="font-medium mb-3 text-gray-200">Sort By</h3>
                <select className="w-full border border-luxury-gold/30 rounded-md py-2 px-3 bg-luxury-black-light text-luxury-cream focus:outline-none focus:ring-2 focus:ring-luxury-gold" onChange={e => {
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
                  // Default sorting (newest)
                  break;
              }
              setFilteredProducts(sortedProducts);
            }}>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>}
        {/* Product Count */}
        <p className="text-gray-400 mb-6">
          Showing {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'product' : 'products'}
        </p>
        {/* Loading State */}
        {loading && <div className="text-center py-12">
            <p className="text-gray-400 text-lg">Loading products...</p>
          </div>}

        {/* Error State */}
        {error && <div className="text-center py-12">
            <p className="text-red-500 text-lg">Error: {error}</p>
            <button onClick={() => window.location.reload()} className="mt-4 bg-luxury-gold text-luxury-black px-4 py-2 rounded-md hover:bg-luxury-gold-light font-semibold transition-all duration-300 hover:scale-105">
              Retry
            </button>
          </div>}

        {/* Products Grid */}
        {!loading && !error && (filteredProducts.length > 0 ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => <ProductCard key={product._id} id={product._id} name={product.name} price={product.price} image={product.image || ''} rating={product.rating} category={product.category || ''} isNew={product.isNew} isFeatured={product.isFeatured} />)}
          : <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              No products found matching your criteria.
            </p>
            <button onClick={clearFilters} className="mt-4 bg-luxury-gold text-luxury-black px-4 py-2 rounded-md hover:bg-luxury-gold-light font-semibold transition-all duration-300 hover:scale-105">
              Clear Filters
            </button>
          </div>)}
      </div>
    </div>;
};
export default Products;