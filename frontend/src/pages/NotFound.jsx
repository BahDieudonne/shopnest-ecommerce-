import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
    <p className="font-display text-8xl font-bold text-gold-500 mb-4">404</p>
    <h1 className="text-xl font-semibold text-navy-900 dark:text-white mb-2">Page not found</h1>
    <p className="text-navy-900/50 dark:text-white/50 mb-8 max-w-sm">The page you're looking for doesn't exist or may have moved.</p>
    <Link to="/" className="flex items-center gap-2 h-12 px-6 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold text-sm">
      <Home size={16} /> Back to Home
    </Link>
  </div>
);

export default NotFound;
