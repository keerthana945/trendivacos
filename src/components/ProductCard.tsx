import React from 'react';
import { ShoppingCartIcon, HeartIcon, StarIcon, CrownIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  image,
  rating,
  category,
  isNew = false,
  isFeatured = false
}) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      price,
      image,
      quantity: 1
    });
  };

  const handleWishlistToggle = () => {
    console.log('Before toggle - isInWishlist:', isInWishlist(id));
    if (isInWishlist(id)) {
      removeFromWishlist(id);
    } else {
      addToWishlist({
        id,
        name,
        price,
        image
      });
    }
    console.log('After toggle - isInWishlist:', isInWishlist(id));
  };
  return (
    <div
      className="product-card rounded-xl overflow-hidden cursor-pointer transform transition-all duration-500 group"
      onClick={() => {
        console.log('Product card clicked, navigating to:', `/products/${id}`);
        navigate(`/products/${id}`);
      }}
    >
      <div className="relative">
        <img
          src={image}
          alt={name}
          onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/400x400?text=No+Image'; }}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between">
          <div className="flex flex-col gap-2">
            {isNew && (
              <span className="bg-luxury-gold text-luxury-black text-xs px-3 py-1 rounded-full font-bold shadow-gold animate-luxury-pulse">
                <CrownIcon className="h-3 w-3 inline mr-1" />
                NEW
              </span>
            )}
            {isFeatured && (
              <span className="bg-luxury-gold-light text-luxury-black text-xs px-3 py-1 rounded-full font-bold shadow-gold">
                <StarIcon className="h-3 w-3 inline mr-1 fill-current" />
                PREMIUM
              </span>
            )}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); handleWishlistToggle(); }}
            className="bg-luxury-black/80 backdrop-blur-sm p-3 rounded-full shadow-luxury hover:bg-luxury-gold transition-all duration-300 border border-luxury-gold/30"
          >
            <HeartIcon
              className={`h-5 w-5 transition-colors duration-300 ${
                isInWishlist(id)
                  ? 'text-red-500 fill-red-500'
                  : 'text-luxury-gold hover:text-luxury-gold-light'
              }`}
            />
          </button>
        </div>
        <div className="absolute top-2 right-2 bg-luxury-gold/90 backdrop-blur-sm text-luxury-black px-3 py-1 rounded-full text-xs font-bold shadow-gold">
          {category}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6 bg-luxury-black-light">
        <h3 className="font-heading font-bold text-xl mb-2 text-luxury-cream group-hover:text-luxury-gold transition-colors duration-300">
          {name}
        </h3>
        <div className="flex items-center mb-3">
          <div className="flex text-luxury-gold">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                className={`h-4 w-4 transition-all duration-300 ${
                  i < Math.floor(rating)
                    ? 'fill-current text-luxury-gold'
                    : 'stroke-current fill-none text-luxury-silver'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-luxury-cream/80 ml-2 font-medium">
            {rating.toFixed(1)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-2xl font-luxury font-bold text-luxury-gold">
              ₹{price.toFixed(0)}
            </span>
            <span className="text-xs text-luxury-cream/60 uppercase tracking-wider">
              Premium Price
            </span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); handleAddToCart(); }}
            className="bg-gold-gradient text-luxury-black px-4 py-3 rounded-lg font-bold text-sm hover:shadow-gold transition-all duration-300 flex items-center border-2 border-luxury-gold hover:border-luxury-gold-light"
          >
            <ShoppingCartIcon className="h-4 w-4 mr-2" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;