import React from 'react';
import { productImageUrl, productImageError } from '../../utils/api';
import { ShoppingCartIcon, HeartIcon, StarIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  isNew?: boolean;
  isFeatured?: boolean;
  onClick?: () => void;
}
const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  image,
  rating,
  category,
  isNew = false,
  isFeatured = false,
  onClick
}) => {
  const navigate = useNavigate();
  const {
    addToCart
  } = useCart();
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      id,
      name,
      price,
      image: productImageUrl(image),
      quantity: 1
    });
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    } else {
      console.log('Product card clicked, navigating to:', `/products/${id}`);
      navigate(`/products/${id}`);
    }
  };

  return <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer" onClick={handleCardClick}>
      <div className="relative">
        <img src={productImageUrl(image)} onError={productImageError} alt={name} className="w-full h-64 object-cover" />
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between">
          <div>
            {isNew && <span className="bg-pink-600 text-white text-xs px-2 py-1 rounded-md">
                NEW
              </span>}
            {isFeatured && <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-md ml-2">
                FEATURED
              </span>}
          </div>
          <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
            <HeartIcon className="h-5 w-5 text-gray-500 hover:text-pink-500" />
          </button>
        </div>
        <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-700">
          {category}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{name}</h3>
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => <StarIcon key={i} className={`h-4 w-4 ${i < Math.floor(rating) ? 'fill-current' : 'stroke-current fill-none'}`} />)}
          </div>
          <span className="text-xs text-gray-500 ml-1">{rating}</span>
        </div>
        <div className="flex justify-between items-center mt-4">
          <span className="font-bold text-white">₹{price.toFixed(2)}</span>
          <button onClick={handleAddToCart} className="bg-pink-600 text-white px-3 py-2 rounded-md text-sm hover:bg-pink-700 flex items-center">
            <ShoppingCartIcon className="h-4 w-4 mr-1" /> Add to Cart
          </button>
        </div>
      </div>
    </div>;
};
export default ProductCard;