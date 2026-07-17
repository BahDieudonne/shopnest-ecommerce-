import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { addToCart } from '../store/slices/cartSlice';
import { addToWishlist, removeFromWishlist } from '../store/slices/wishlistSlice';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { wishlist } = useSelector((s) => s.wishlist);

  const isWishlisted = wishlist?.products?.some((p) => p._id === product._id);
  const discount = product.oldPrice > product.price
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to your cart');
      navigate('/login');
      return;
    }
    dispatch(addToCart({ productId: product._id, quantity: 1 }))
      .unwrap()
      .then(() => toast.success(`${product.name} added to cart`))
      .catch((err) => toast.error(err));
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please sign in to save items');
      navigate('/login');
      return;
    }
    if (isWishlisted) {
      dispatch(removeFromWishlist(product._id));
      toast.success('Removed from wishlist');
    } else {
      dispatch(addToWishlist(product._id));
      toast.success('Added to wishlist');
    }
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group relative flex flex-col bg-white dark:bg-navy-800 rounded-xl2 overflow-hidden border border-navy-900/5 dark:border-white/10 shadow-card hover:shadow-card-hover transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-navy-900/5">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-gold-500 text-navy-900 text-xs font-bold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute top-3 right-3 bg-navy-900 text-white text-xs font-semibold px-2 py-1 rounded-full">
            Out of stock
          </span>
        )}
        <button
          onClick={handleToggleWishlist}
          aria-label="Toggle wishlist"
          className="absolute bottom-3 right-3 h-9 w-9 rounded-full bg-white/90 dark:bg-navy-900/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
        >
          <Heart size={16} className={isWishlisted ? 'fill-gold-500 text-gold-500' : 'text-navy-900 dark:text-white'} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-navy-900/50 dark:text-white/50 mb-1">{product.brand}</p>
        <h3 className="text-sm font-medium text-navy-900 dark:text-white line-clamp-2 mb-2 flex-1">{product.name}</h3>

        <div className="flex items-center gap-1 mb-2">
          <Star size={13} className="fill-gold-500 text-gold-500" />
          <span className="text-xs text-navy-900/70 dark:text-white/70">{product.rating?.toFixed(1) || '0.0'}</span>
          <span className="text-xs text-navy-900/40 dark:text-white/40">({product.numReviews || 0})</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-navy-900 dark:text-white">${product.price}</span>
            {product.oldPrice > 0 && (
              <span className="text-xs text-navy-900/40 dark:text-white/40 line-through">${product.oldPrice}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            aria-label="Add to cart"
            className="h-9 w-9 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 dark:hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={15} />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
