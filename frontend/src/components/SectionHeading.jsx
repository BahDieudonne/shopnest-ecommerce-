import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const SectionHeading = ({ eyebrow, title, viewAllLink }) => (
  <div className="flex items-end justify-between mb-8">
    <div>
      {eyebrow && <p className="text-xs font-semibold tracking-widest uppercase text-gold-600 dark:text-gold-400 mb-2">{eyebrow}</p>}
      <h2 className="font-display text-2xl md:text-3xl font-bold text-navy-900 dark:text-white">{title}</h2>
    </div>
    {viewAllLink && (
      <Link to={viewAllLink} className="hidden sm:flex items-center gap-1 text-sm font-medium text-navy-900 dark:text-white hover:text-gold-500 transition-colors">
        View all <ArrowRight size={15} />
      </Link>
    )}
  </div>
);

export default SectionHeading;
