import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../hooks/useAuth';

const Wishlist = () => {
  const { wishlist } = useSelector((s) => s.wishlist);
  const { isAuthenticated } = useAuth();
  const products = wishlist?.products || [];

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <Heart size={40} className="mx-auto text-navy-900/20 dark:text-white/20 mb-4" />
        <p className="text-navy-900/60 dark:text-white/60 mb-4">Sign in to view your saved items.</p>
        <Link to="/login" className="inline-block px-6 py-3 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">Sign In</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white mb-2">Wishlist</h1>
      <p className="text-sm text-navy-900/50 dark:text-white/50 mb-8">{products.length} saved items</p>

      {products.length === 0 ? (
        <div className="text-center py-16">
          <Heart size={40} className="mx-auto text-navy-900/20 dark:text-white/20 mb-4" />
          <p className="text-navy-900/60 dark:text-white/60 mb-4">Your wishlist is empty.</p>
          <Link to="/shop" className="inline-block px-6 py-3 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 text-sm font-semibold">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
