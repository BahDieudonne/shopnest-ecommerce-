import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Search, Heart, ShoppingCart, User, Menu, X, Moon, Sun, ChevronDown, LogOut, Package, LayoutDashboard
} from 'lucide-react';
import { toggleDarkMode, toggleMobileMenu, closeMobileMenu } from '../store/slices/uiSlice';
import { logout } from '../store/slices/authSlice';
import { useCategories } from '../hooks/useCategories';
import api from '../api/axios';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const { cart } = useSelector((s) => s.cart);
  const { wishlist } = useSelector((s) => s.wishlist);
  const { darkMode, isMobileMenuOpen } = useSelector((s) => s.ui);
  const { data: categories = [] } = useCategories();

  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const searchRef = useRef(null);

  const cartCount = cart?.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;
  const wishlistCount = wishlist?.products?.length || 0;

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowSuggestions(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchTerm.trim().length < 2) {
        setSuggestions([]);
        return;
      }
      try {
        const { data } = await api.get(`/products/suggestions?keyword=${encodeURIComponent(searchTerm)}`);
        setSuggestions(data.suggestions);
      } catch {
        setSuggestions([]);
      }
    };
    const debounce = setTimeout(fetchSuggestions, 250);
    return () => clearTimeout(debounce);
  }, [searchTerm]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setShowSuggestions(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setAccountMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-navy-900/95 backdrop-blur border-b border-navy-900/10 dark:border-white/10">
      <div className="hidden md:block bg-navy-900 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-9">
          <p>Free shipping on orders over $100</p>
          <div className="flex gap-4">
            <Link to="/contact" className="hover:text-gold-400 transition-colors">Help</Link>
            <Link to="/orders" className="hover:text-gold-400 transition-colors">Track Order</Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 h-16 md:h-20">
          <button
            className="lg:hidden p-2 -ml-2 text-navy-900 dark:text-white"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="font-display text-2xl md:text-3xl font-bold text-navy-900 dark:text-white">
              Shop<span className="text-gold-500">Nest</span>
            </span>
          </Link>

          <div className="hidden lg:block relative">
            <button
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-navy-900 dark:text-white hover:text-gold-500 transition-colors"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              Categories <ChevronDown size={16} />
            </button>
            {megaMenuOpen && (
              <div
                className="absolute top-full left-0 mt-1 w-[560px] bg-white dark:bg-navy-800 rounded-xl2 shadow-card-hover border border-navy-900/5 dark:border-white/10 p-6 grid grid-cols-3 gap-4"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
              >
                {categories.map((cat) => (
                  <Link
                    key={cat._id}
                    to={`/category/${cat.slug}`}
                    className="text-sm text-navy-700 dark:text-gray-300 hover:text-gold-500 transition-colors py-1"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="hidden md:block flex-1 max-w-xl relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setShowSuggestions(true); }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search products, brands, categories..."
                className="w-full h-11 pl-4 pr-11 rounded-full border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/40"
              />
              <button type="submit" className="absolute right-1 top-1 h-9 w-9 flex items-center justify-center rounded-full bg-navy-900 text-white hover:bg-navy-800 transition-colors">
                <Search size={16} />
              </button>
            </form>
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-navy-800 rounded-xl shadow-card-hover border border-navy-900/5 dark:border-white/10 overflow-hidden z-50">
                {suggestions.map((s) => (
                  <Link
                    key={s._id}
                    to={`/product/${s.slug}`}
                    onClick={() => setShowSuggestions(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-navy-900/5 dark:hover:bg-white/5 transition-colors"
                  >
                    <img src={s.images[0]} alt="" className="w-9 h-9 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-navy-900 dark:text-white truncate">{s.name}</p>
                      <p className="text-xs text-gold-600 dark:text-gold-400">${s.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 ml-auto">
            <button
              onClick={() => dispatch(toggleDarkMode())}
              className="p-2 rounded-full hover:bg-navy-900/5 dark:hover:bg-white/10 text-navy-900 dark:text-white transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link to="/wishlist" className="relative p-2 rounded-full hover:bg-navy-900/5 dark:hover:bg-white/10 text-navy-900 dark:text-white transition-colors" aria-label="Wishlist">
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-gold-500 text-[10px] font-bold text-navy-900 flex items-center justify-center">{wishlistCount}</span>
              )}
            </Link>

            <Link to="/cart" className="relative p-2 rounded-full hover:bg-navy-900/5 dark:hover:bg-white/10 text-navy-900 dark:text-white transition-colors" aria-label="Cart">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-gold-500 text-[10px] font-bold text-navy-900 flex items-center justify-center">{cartCount}</span>
              )}
            </Link>

            <div className="relative">
              <button
                onClick={() => setAccountMenuOpen((v) => !v)}
                className="p-2 rounded-full hover:bg-navy-900/5 dark:hover:bg-white/10 text-navy-900 dark:text-white transition-colors"
                aria-label="Account"
              >
                <User size={20} />
              </button>
              {accountMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setAccountMenuOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-navy-800 rounded-xl shadow-card-hover border border-navy-900/5 dark:border-white/10 py-2 z-50">
                    {user ? (
                      <>
                        <p className="px-4 py-2 text-xs text-navy-900/50 dark:text-white/50 truncate">Signed in as<br /><span className="text-navy-900 dark:text-white font-medium">{user.name}</span></p>
                        <Link to="/dashboard" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-navy-900/5 dark:hover:bg-white/5 dark:text-white"><LayoutDashboard size={16} /> Dashboard</Link>
                        <Link to="/orders" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-navy-900/5 dark:hover:bg-white/5 dark:text-white"><Package size={16} /> Orders</Link>
                        {user.role === 'admin' && (
                          <Link to="/admin" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-navy-900/5 dark:hover:bg-white/5 dark:text-white"><LayoutDashboard size={16} /> Admin Panel</Link>
                        )}
                        <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"><LogOut size={16} /> Sign out</button>
                      </>
                    ) : (
                      <>
                        <Link to="/login" onClick={() => setAccountMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-navy-900/5 dark:hover:bg-white/5 dark:text-white">Sign in</Link>
                        <Link to="/register" onClick={() => setAccountMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-navy-900/5 dark:hover:bg-white/5 dark:text-white">Create account</Link>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-navy-900/10 dark:border-white/10 bg-white dark:bg-navy-900 px-4 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="w-full h-11 pl-4 pr-11 rounded-full border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm"
            />
            <button type="submit" className="absolute right-1 top-1 h-9 w-9 flex items-center justify-center rounded-full bg-navy-900 text-white"><Search size={16} /></button>
          </form>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((cat) => (
              <Link key={cat._id} to={`/category/${cat.slug}`} onClick={() => dispatch(closeMobileMenu())} className="text-sm text-navy-700 dark:text-gray-300 py-1.5">
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
