import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import { SearchX } from 'lucide-react';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { data, isLoading } = useProducts({ keyword: query, limit: 24 });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="font-display text-2xl md:text-3xl font-bold text-navy-900 dark:text-white mb-1">
        Search results for &ldquo;{query}&rdquo;
      </h1>
      <p className="text-sm text-navy-900/50 dark:text-white/50 mb-8">{data?.total ?? '...'} results found</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
          : data?.products.map((p) => <ProductCard key={p._id} product={p} />)}
      </div>

      {!isLoading && data?.products.length === 0 && (
        <div className="text-center py-24">
          <SearchX size={40} className="mx-auto text-navy-900/20 dark:text-white/20 mb-4" />
          <p className="text-navy-900/60 dark:text-white/60">No products found for this search.</p>
          <p className="text-navy-900/40 dark:text-white/40 text-sm mt-1">Try a different keyword or browse categories instead.</p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
