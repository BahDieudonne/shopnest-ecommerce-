import { Star } from 'lucide-react';

const StarRating = ({ rating = 0, size = 16, showValue = false, count }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={size}
        className={i <= Math.round(rating) ? 'fill-gold-500 text-gold-500' : 'text-navy-900/20 dark:text-white/20'}
      />
    ))}
    {showValue && <span className="text-sm text-navy-900/70 dark:text-white/70 ml-1">{rating?.toFixed(1)}</span>}
    {typeof count === 'number' && <span className="text-sm text-navy-900/40 dark:text-white/40">({count})</span>}
  </div>
);

export default StarRating;
