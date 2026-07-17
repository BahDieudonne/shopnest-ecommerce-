import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  Heart, Share2, Truck, ShieldCheck, RotateCcw, Minus, Plus, ChevronRight, Facebook, Twitter, Link as LinkIcon
} from 'lucide-react';
import { useProduct, useProductReviews } from '../hooks/useProducts';
import { useAuth } from '../hooks/useAuth';
import { addToCart } from '../store/slices/cartSlice';
import { addToWishlist, removeFromWishlist } from '../store/slices/wishlistSlice';
import StarRating from '../components/StarRating';
import ProductCard from '../components/ProductCard';
import api from '../api/axios';

const RECENTLY_VIEWED_KEY = 'shopnest_recently_viewed';

const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuth();
  const { wishlist } = useSelector((s) => s.wishlist);

  const { data, isLoading } = useProduct(slug);
  const product = data?.product;
  const relatedProducts = data?.relatedProducts || [];

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState({});
  const [activeTab, setActiveTab] = useState('description');
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const { data: reviews = [] } = useProductReviews(product?._id);

  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    setQuantity(1);
    setSelectedVariants({});
    window.scrollTo(0, 0);

    // Track recently viewed in localStorage
    const stored = JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY) || '[]');
    const filtered = stored.filter((p) => p.slug !== product.slug);
    filtered.unshift({ _id: product._id, name: product.name, slug: product.slug, images: product.images, price: product.price, oldPrice: product.oldPrice, rating: product.rating, numReviews: product.numReviews, stock: product.stock, brand: product.brand });
    const trimmed = filtered.slice(0, 8);
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(trimmed));
    setRecentlyViewed(trimmed.filter((p) => p.slug !== product.slug));
  }, [product]);

  const isWishlisted = wishlist?.products?.some((p) => p._id === product?._id);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to your cart');
      navigate('/login');
      return;
    }
    dispatch(addToCart({ productId: product._id, quantity, variant: selectedVariants }))
      .unwrap()
      .then(() => toast.success('Added to cart'))
      .catch((err) => toast.error(err));
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to continue');
      navigate('/login');
      return;
    }
    dispatch(addToCart({ productId: product._id, quantity, variant: selectedVariants }))
      .unwrap()
      .then(() => navigate('/checkout'))
      .catch((err) => toast.error(err));
  };

  const handleToggleWishlist = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to save items');
      navigate('/login');
      return;
    }
    if (isWishlisted) dispatch(removeFromWishlist(product._id));
    else dispatch(addToWishlist(product._id));
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`, '_blank');
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please sign in to leave a review');
      navigate('/login');
      return;
    }
    try {
      await api.post(`/products/${product._id}/reviews`, reviewForm);
      toast.success('Review submitted — thank you!');
      setReviewForm({ rating: 5, title: '', comment: '' });
      queryClient.invalidateQueries({ queryKey: ['reviews', product._id] });
      queryClient.invalidateQueries({ queryKey: ['product', slug] });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review');
    }
  };

  if (isLoading) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center text-navy-900/50 dark:text-white/50">Loading product...</div>;
  }
  if (!product) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center text-navy-900/50 dark:text-white/50">Product not found.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-xs text-navy-900/50 dark:text-white/50 mb-6">
        <Link to="/" className="hover:text-gold-500">Home</Link>
        <ChevronRight size={12} />
        <Link to={`/category/${product.category?.slug}`} className="hover:text-gold-500">{product.category?.name}</Link>
        <ChevronRight size={12} />
        <span className="text-navy-900 dark:text-white truncate max-w-xs">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* GALLERY */}
        <div>
          <div className="aspect-square rounded-xl2 overflow-hidden bg-navy-900/5 mb-4">
            <img src={product.images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-5 gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${activeImage === i ? 'border-gold-500' : 'border-transparent'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* INFO */}
        <div>
          <p className="text-sm text-gold-600 dark:text-gold-400 font-medium mb-1">{product.brand}</p>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-navy-900 dark:text-white mb-3">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <StarRating rating={product.rating} count={product.numReviews} />
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-3xl font-bold text-navy-900 dark:text-white">${product.price}</span>
            {product.oldPrice > 0 && (
              <>
                <span className="text-lg text-navy-900/40 dark:text-white/40 line-through">${product.oldPrice}</span>
                <span className="text-sm font-semibold text-green-600 bg-green-50 dark:bg-green-500/10 px-2 py-0.5 rounded-full">
                  Save {product.discountPercentage}%
                </span>
              </>
            )}
          </div>

          <p className="text-navy-900/70 dark:text-white/70 text-sm leading-relaxed mb-6">{product.description}</p>

          {/* Variants */}
          {product.variants?.map((variant) => (
            <div key={variant.name} className="mb-5">
              <p className="text-sm font-medium text-navy-900 dark:text-white mb-2">{variant.name}</p>
              <div className="flex flex-wrap gap-2">
                {variant.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelectedVariants((prev) => ({ ...prev, [variant.name]: opt }))}
                    className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                      selectedVariants[variant.name] === opt
                        ? 'bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 border-navy-900 dark:border-gold-500'
                        : 'border-navy-900/15 dark:border-white/15 text-navy-900 dark:text-white hover:border-gold-500'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity + actions */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-navy-900/15 dark:border-white/15 rounded-full">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="p-3 text-navy-900 dark:text-white"><Minus size={14} /></button>
              <span className="w-8 text-center text-sm font-medium dark:text-white">{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))} className="p-3 text-navy-900 dark:text-white"><Plus size={14} /></button>
            </div>
            <p className="text-sm text-navy-900/50 dark:text-white/50">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
          </div>

          <div className="flex gap-3 mb-6">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 h-12 rounded-full border-2 border-navy-900 dark:border-white text-navy-900 dark:text-white font-semibold text-sm hover:bg-navy-900 hover:text-white dark:hover:bg-white dark:hover:text-navy-900 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              className="flex-1 h-12 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Buy Now
            </button>
            <button
              onClick={handleToggleWishlist}
              aria-label="Toggle wishlist"
              className="h-12 w-12 rounded-full border border-navy-900/15 dark:border-white/15 flex items-center justify-center shrink-0"
            >
              <Heart size={18} className={isWishlisted ? 'fill-gold-500 text-gold-500' : 'text-navy-900 dark:text-white'} />
            </button>
          </div>

          {/* Share */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs text-navy-900/50 dark:text-white/50 flex items-center gap-1"><Share2 size={13} /> Share:</span>
            <button onClick={() => handleShare('facebook')} className="text-navy-900/50 dark:text-white/50 hover:text-gold-500"><Facebook size={16} /></button>
            <button onClick={() => handleShare('twitter')} className="text-navy-900/50 dark:text-white/50 hover:text-gold-500"><Twitter size={16} /></button>
            <button onClick={() => handleShare('copy')} className="text-navy-900/50 dark:text-white/50 hover:text-gold-500"><LinkIcon size={16} /></button>
          </div>

          {/* Shipping info */}
          <div className="border-t border-navy-900/10 dark:border-white/10 pt-6 space-y-3">
            <div className="flex items-center gap-3 text-sm text-navy-900/70 dark:text-white/70">
              <Truck size={16} className="text-gold-500" /> {product.shippingDetails?.freeShipping ? 'Free shipping' : 'Standard shipping'} · {product.shippingDetails?.estimatedDays}
            </div>
            <div className="flex items-center gap-3 text-sm text-navy-900/70 dark:text-white/70">
              <RotateCcw size={16} className="text-gold-500" /> 30-day return policy
            </div>
            <div className="flex items-center gap-3 text-sm text-navy-900/70 dark:text-white/70">
              <ShieldCheck size={16} className="text-gold-500" /> Secure checkout, buyer protection
            </div>
          </div>
        </div>
      </div>

      {/* TABS: Specs / Reviews */}
      <div className="mt-16">
        <div className="flex gap-8 border-b border-navy-900/10 dark:border-white/10">
          {['description', 'specifications', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-medium capitalize border-b-2 transition-colors ${
                activeTab === tab ? 'border-gold-500 text-navy-900 dark:text-white' : 'border-transparent text-navy-900/40 dark:text-white/40'
              }`}
            >
              {tab === 'reviews' ? `Reviews (${product.numReviews || 0})` : tab}
            </button>
          ))}
        </div>

        <div className="py-8">
          {activeTab === 'description' && (
            <div className="max-w-3xl">
              <p className="text-navy-900/70 dark:text-white/70 leading-relaxed mb-4">{product.description}</p>
              {product.features?.length > 0 && (
                <ul className="space-y-2">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-navy-900/70 dark:text-white/70">
                      <span className="text-gold-500 mt-1">•</span> {f}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="max-w-2xl divide-y divide-navy-900/10 dark:divide-white/10">
              {Object.entries(product.specifications || {}).map(([key, value]) => (
                <div key={key} className="flex justify-between py-3 text-sm">
                  <span className="text-navy-900/50 dark:text-white/50">{key}</span>
                  <span className="text-navy-900 dark:text-white font-medium">{value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="max-w-3xl">
              <div className="space-y-6 mb-10">
                {reviews.length === 0 && <p className="text-sm text-navy-900/50 dark:text-white/50">No reviews yet. Be the first to share your thoughts.</p>}
                {reviews.map((r) => (
                  <div key={r._id} className="border-b border-navy-900/10 dark:border-white/10 pb-6">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-sm text-navy-900 dark:text-white">{r.name}</p>
                      {r.verifiedPurchase && <span className="text-xs text-green-600 bg-green-50 dark:bg-green-500/10 px-2 py-0.5 rounded-full">Verified Purchase</span>}
                    </div>
                    <StarRating rating={r.rating} size={13} />
                    {r.title && <p className="font-medium text-sm text-navy-900 dark:text-white mt-2">{r.title}</p>}
                    <p className="text-sm text-navy-900/60 dark:text-white/60 mt-1">{r.comment}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmitReview} className="bg-navy-900/[0.02] dark:bg-white/5 rounded-xl2 p-6">
                <h4 className="font-semibold text-navy-900 dark:text-white mb-4">Write a review</h4>
                <div className="mb-4">
                  <StarRating
                    rating={reviewForm.rating}
                  />
                  <div className="flex gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" onClick={() => setReviewForm((f) => ({ ...f, rating: n }))} className="text-xs px-2 py-1 rounded bg-white dark:bg-navy-800 border border-navy-900/10 dark:border-white/10 dark:text-white">{n}</button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Review title"
                  value={reviewForm.title}
                  onChange={(e) => setReviewForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full h-10 px-4 mb-3 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm"
                />
                <textarea
                  placeholder="Share details about your experience..."
                  required
                  rows={4}
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                  className="w-full px-4 py-3 mb-3 rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm resize-none"
                />
                <button type="submit" className="h-10 px-6 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">
                  Submit Review
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h3 className="font-display text-xl font-bold text-navy-900 dark:text-white mb-6">You may also like</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.slice(0, 4).map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      )}

      {/* RECENTLY VIEWED */}
      {recentlyViewed.length > 0 && (
        <div className="mt-16">
          <h3 className="font-display text-xl font-bold text-navy-900 dark:text-white mb-6">Recently viewed</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {recentlyViewed.slice(0, 4).map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
