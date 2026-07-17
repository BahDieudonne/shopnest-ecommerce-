import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import FilterSidebar from '../components/FilterSidebar';

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popularity', label: 'Most Popular' }
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { data: categories = [] } = useCategories();

  const page = Number(searchParams.get('page')) || 1;
  const queryParams = useMemo(() => {
    const params = { page, limit: 12 };
    ['category', 'brand', 'minPrice', 'maxPrice', 'minRating', 'sort', 'featured', 'bestSeller', 'newArrival', 'flashSale'].forEach((key) => {
      const val = searchParams.get(key);
      if (val) params[key] = val;
    });
    return params;
  }, [searchParams, page]);

  const { data, isLoading } = useProducts(queryParams);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === null || value === undefined || value === '') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    next.delete('page');
    setSearchParams(next);
  };

  const goToPage = (p) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', p);
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeFilterCount = ['category', 'brand', 'minPrice', 'maxPrice', 'minRating'].filter((k) => searchParams.get(k)).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white">Shop</h1>
          <p className="text-navy-900/50 dark:text-white/50 text-sm mt-1">{data?.total ?? '...'} products</p>
        </div>
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-full border border-navy-900/10 dark:border-white/10 text-sm dark:text-white"
        >
          <SlidersHorizontal size={15} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>
      </div>

      <div className="flex gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <FilterSidebar categories={categories} searchParams={searchParams} updateFilter={updateFilter} />
        </aside>

        {/* Mobile filter drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-navy-900/60" onClick={() => setMobileFiltersOpen(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-navy-900 p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-navy-900 dark:text-white">Filters</h3>
                <button onClick={() => setMobileFiltersOpen(false)} className="dark:text-white"><X size={20} /></button>
              </div>
              <FilterSidebar categories={categories} searchParams={searchParams} updateFilter={updateFilter} />
            </div>
          </div>
        )}

        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <div className="flex flex-wrap gap-2">
              {['category', 'brand', 'minRating'].map((key) =>
                searchParams.get(key) ? (
                  <button
                    key={key}
                    onClick={() => updateFilter(key, null)}
                    className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-navy-900/5 dark:bg-white/10 text-navy-900 dark:text-white"
                  >
                    {searchParams.get(key)} <X size={12} />
                  </button>
                ) : null
              )}
            </div>
            <select
              value={searchParams.get('sort') || 'newest'}
              onChange={(e) => updateFilter('sort', e.target.value)}
              className="text-sm border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white rounded-full px-4 py-2 focus:outline-none"
            >
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {isLoading
              ? Array.from({ length: 9 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : data?.products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>

          {!isLoading && data?.products.length === 0 && (
            <div className="text-center py-20">
              <p className="text-navy-900/50 dark:text-white/50">No products match your filters.</p>
            </div>
          )}

          {data?.pages > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              {Array.from({ length: data.pages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToPage(i + 1)}
                  className={`h-10 w-10 rounded-full text-sm font-medium transition-colors ${
                    page === i + 1 ? 'bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900' : 'text-navy-900 dark:text-white hover:bg-navy-900/5 dark:hover:bg-white/10'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
