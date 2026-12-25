import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCartIcon, HeartIcon, StarIcon, ArrowLeftIcon } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { apiUrl, productImages, missingProductImage, productImageError } from '../../utils/api';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  rating: number;
  numReviews: number;
  category: string;
  isNew?: boolean;
  isFeatured?: boolean;
  ingredients: string;
  howToUse: string;
  countInStock: number;
}

interface ProductDetailProps {
  productId?: string;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ productId }) => {
  const { id: paramId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const productIdToUse = productId || paramId;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        console.log('Fetching product with ID:', productIdToUse);
        const response = await fetch(apiUrl(`/api/products/${productIdToUse}`));
        console.log('Response status:', response.status);
        if (response.ok) {
          const data = await response.json();
          console.log('Fetched product data:', data);
          const images = productImages(data.images);
          setSelectedImage(0);
          setProduct({ ...data, images: images.length ? images : [missingProductImage] });
        } else {
          console.error('Failed to fetch product, status:', response.status);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    };
    if (productIdToUse) fetchProduct();
  }, [productIdToUse]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.images[0] || '',
        quantity: 1
      });
    }
  };

  const handleWishlistToggle = () => {
    if (product) {
      if (isInWishlist(product._id)) {
        removeFromWishlist(product._id);
      } else {
        addToWishlist({
          id: product._id,
          name: product.name,
          price: product.price,
          image: product.images[0] || ''
        });
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-pink-50 flex items-center justify-center">
        <div className="text-pink-600">Loading...</div>
      </div>
    );
  }



  if (!product) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
          <button
            onClick={() => window.history.back()}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={product.images[selectedImage] || missingProductImage}
                alt={product.name}
                onError={productImageError}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 ${
                      selectedImage === index ? 'border-pink-500' : 'border-gray-300'
                    }`}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} onError={productImageError} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'stroke-current fill-none'}`}
                    />
                  ))}
                </div>
                <span className="text-gray-600 text-sm">({product.numReviews} reviews)</span>
                <span className="text-gray-600 text-sm">•</span>
                <span className="text-gray-600 text-sm">{product.category}</span>
              </div>
              <p className="text-2xl font-bold text-pink-600 mb-2">₹{product.price.toFixed(2)}</p>
              <div className="flex space-x-2 mb-4">
                {product.isNew && (
                  <span className="inline-block bg-pink-100 text-pink-800 text-xs px-2 py-1 rounded-full">
                    NEW
                  </span>
                )}
                {product.isFeatured && (
                  <span className="inline-block bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                    FEATURED
                  </span>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 text-sm">{product.description}</p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleAddToCart}
                disabled={product.countInStock === 0}
                className="flex-1 bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 disabled:bg-gray-400 flex items-center justify-center text-sm"
              >
                <ShoppingCartIcon className="h-4 w-4 mr-2" />
                {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button
                onClick={handleWishlistToggle}
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <HeartIcon
                  className={`h-5 w-5 ${isInWishlist(product._id) ? 'text-red-500 fill-current' : 'text-gray-400'}`}
                />
              </button>
            </div>

            {product.ingredients && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Ingredients</h3>
                <p className="text-gray-700 text-sm">{product.ingredients}</p>
              </div>
            )}

            {product.howToUse && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">How to Use</h3>
                <p className="text-gray-700 text-sm">{product.howToUse}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
