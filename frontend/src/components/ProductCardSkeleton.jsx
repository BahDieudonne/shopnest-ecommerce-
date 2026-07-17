const ProductCardSkeleton = () => (
  <div className="rounded-xl2 overflow-hidden border border-navy-900/5 dark:border-white/10 animate-pulse">
    <div className="aspect-square bg-navy-900/10 dark:bg-white/10" />
    <div className="p-4 space-y-2">
      <div className="h-3 w-1/3 bg-navy-900/10 dark:bg-white/10 rounded" />
      <div className="h-4 w-full bg-navy-900/10 dark:bg-white/10 rounded" />
      <div className="h-4 w-2/3 bg-navy-900/10 dark:bg-white/10 rounded" />
      <div className="h-5 w-1/2 bg-navy-900/10 dark:bg-white/10 rounded mt-2" />
    </div>
  </div>
);

export default ProductCardSkeleton;
