import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useProducts } from '../hooks/useProducts';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';

const CategoryPage = () => {
  const { slug } = useParams();

  const { data: category } = useQuery({
    queryKey: ['category', slug],
    queryFn: async () => {
      const { data } = await api.get(`/categories/${slug}`);
      return data.category;
    }
  });

  const { data, isLoading } = useProducts({ category: slug, limit: 24 });

  return (
    <div>
      {category && (
        <div className="relative h-56 md:h-72 overflow-hidden">
          <img src={category.image} alt={category.name} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy-900/60" />
          <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center">
            <p className="text-xs text-white/60 mb-2">
              <Link to="/" className="hover:text-gold-400">Home</Link> / {category.name}
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white">{category.name}</h1>
            {category.description && <p className="text-white/70 mt-2 max-w-xl text-sm md:text-base">{category.description}</p>}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-10">
        <p className="text-sm text-navy-900/50 dark:text-white/50 mb-6">{data?.total ?? '...'} products</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : data?.products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
        {!isLoading && data?.products.length === 0 && (
          <p className="text-center py-20 text-navy-900/50 dark:text-white/50">No products in this category yet.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
