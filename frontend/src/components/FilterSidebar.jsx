import { useState } from 'react';
import { Star } from 'lucide-react';

const FilterSidebar = ({ categories, searchParams, updateFilter }) => {
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');

  const applyPriceFilter = () => {
    updateFilter('minPrice', minPrice || null);
    updateFilter('maxPrice', maxPrice || null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h4 className="font-semibold text-sm text-navy-900 dark:text-white mb-3">Category</h4>
        <div className="space-y-1.5">
          <button
            onClick={() => updateFilter('category', null)}
            className={`block text-sm ${!searchParams.get('category') ? 'text-gold-600 dark:text-gold-400 font-medium' : 'text-navy-900/60 dark:text-white/60'}`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => updateFilter('category', cat.slug)}
              className={`block text-sm ${searchParams.get('category') === cat.slug ? 'text-gold-600 dark:text-gold-400 font-medium' : 'text-navy-900/60 dark:text-white/60'}`}
            >
              {cat.name} <span className="text-navy-900/30 dark:text-white/30">({cat.productCount})</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-sm text-navy-900 dark:text-white mb-3">Price Range</h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full h-9 px-3 text-sm rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white"
          />
          <span className="text-navy-900/30">–</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full h-9 px-3 text-sm rounded-lg border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white"
          />
        </div>
        <button
          onClick={applyPriceFilter}
          className="mt-2 w-full h-9 text-sm font-medium rounded-lg bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 hover:opacity-90"
        >
          Apply
        </button>
      </div>

      <div>
        <h4 className="font-semibold text-sm text-navy-900 dark:text-white mb-3">Minimum Rating</h4>
        <div className="space-y-1.5">
          {[4, 3, 2, 1].map((r) => (
            <button
              key={r}
              onClick={() => updateFilter('minRating', String(r))}
              className={`flex items-center gap-1 text-sm ${searchParams.get('minRating') === String(r) ? 'text-gold-600 dark:text-gold-400' : 'text-navy-900/60 dark:text-white/60'}`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} className={i < r ? 'fill-gold-500 text-gold-500' : 'text-navy-900/15 dark:text-white/15'} />
              ))}
              <span className="ml-1">&amp; up</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
