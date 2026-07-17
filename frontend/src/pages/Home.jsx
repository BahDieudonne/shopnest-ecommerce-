import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Headphones, Star } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import SectionHeading from '../components/SectionHeading';
import FlashSaleCountdown from '../components/FlashSaleCountdown';

const heroSlides = [
  {
    eyebrow: 'New Season',
    title: 'Style that moves with your day',
    subtitle: 'Fresh arrivals across fashion, tech, and home — curated for how you actually live.',
    cta: 'Shop new arrivals',
    link: '/shop?newArrival=true',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?fm=jpg&q=80&w=1600&auto=format&fit=crop'
  },
  {
    eyebrow: 'Flash Sale',
    title: 'Up to 40% off select electronics',
    subtitle: 'Limited-time prices on the tech you have been waiting to upgrade.',
    cta: 'Shop the sale',
    link: '/shop?flashSale=true',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?fm=jpg&q=80&w=1600&auto=format&fit=crop'
  },
  {
    eyebrow: 'Editor\u2019s Pick',
    title: 'Everyday essentials, elevated',
    subtitle: 'Thoughtfully made basics for your wardrobe and your home.',
    cta: 'Explore the edit',
    link: '/shop?featured=true',
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?fm=jpg&q=80&w=1600&auto=format&fit=crop'
  }
];

const testimonials = [
  { name: 'Amara N.', quote: 'Ordering was seamless and my package arrived two days earlier than expected. Genuinely impressed.', rating: 5 },
  { name: 'Jason L.', quote: 'The product quality matched the photos exactly. This is my new go-to store for tech.', rating: 5 },
  { name: 'Priya S.', quote: 'Customer support helped me swap a size within minutes. Made me a repeat customer.', rating: 4 }
];

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const { data: categories = [] } = useCategories();
  const { data: flashSaleData, isLoading: flashLoading } = useProducts({ flashSale: 'true', limit: 4 });
  const { data: bestSellersData, isLoading: bestLoading } = useProducts({ bestSeller: 'true', limit: 8 });
  const { data: newArrivalsData, isLoading: newLoading } = useProducts({ newArrival: 'true', limit: 8 });
  const { data: trendingData, isLoading: trendingLoading } = useProducts({ sort: 'popularity', limit: 4 });

  useEffect(() => {
    const timer = setInterval(() => setActiveSlide((s) => (s + 1) % heroSlides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[activeSlide];
  const flashProducts = flashSaleData?.products || [];
  const earliestFlashSaleEnd = flashProducts.reduce((earliest, p) => {
    if (!p.flashSaleEndsAt) return earliest;
    const t = new Date(p.flashSaleEndsAt).getTime();
    return !earliest || t < earliest ? t : earliest;
  }, null);

  return (
    <div>
      {/* HERO */}
      <section className="relative h-[520px] md:h-[600px] overflow-hidden bg-navy-900">
        {heroSlides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === activeSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={s.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/60 to-navy-900/20" />
          </div>
        ))}
        <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
          <div className="max-w-lg">
            <p className="text-gold-400 font-semibold tracking-widest uppercase text-xs mb-4">{slide.eyebrow}</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-4">{slide.title}</h1>
            <p className="text-white/70 text-base md:text-lg mb-8">{slide.subtitle}</p>
            <Link
              to={slide.link}
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              {slide.cta} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === activeSlide ? 'w-8 bg-gold-500' : 'w-1.5 bg-white/40'}`}
            />
          ))}
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="border-b border-navy-900/5 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Truck, label: 'Free shipping over $100' },
            { icon: RotateCcw, label: '30-day easy returns' },
            { icon: ShieldCheck, label: 'Secure checkout' },
            { icon: Headphones, label: '24/7 customer support' }
          ].map(({ icon: Icon, label }, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-gold-600 dark:text-gold-400" />
              </div>
              <p className="text-xs md:text-sm text-navy-900/70 dark:text-white/70">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionHeading eyebrow="Shop by category" title="Find exactly what you need" />
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.slice(0, 12).map((cat) => (
            <Link
              key={cat._id}
              to={`/category/${cat.slug}`}
              className="group relative aspect-square rounded-xl2 overflow-hidden"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/10 to-transparent" />
              <p className="absolute bottom-3 left-3 right-3 text-white text-sm font-semibold">{cat.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FLASH SALE */}
      {(flashLoading || flashProducts.length > 0) && (
        <section className="bg-navy-900 py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-gold-400 mb-2">Limited Time</p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Flash Sale</h2>
              </div>
              {earliestFlashSaleEnd && <FlashSaleCountdown endTime={earliestFlashSaleEnd} />}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {flashLoading
                ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
                : flashProducts.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionHeading eyebrow="Customer favorites" title="Best sellers" viewAllLink="/shop?bestSeller=true" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {bestLoading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : bestSellersData?.products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="relative rounded-xl2 overflow-hidden bg-gold-500">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-10 md:p-14">
              <p className="text-navy-900/70 font-semibold tracking-widest uppercase text-xs mb-3">Members save more</p>
              <h3 className="font-display text-3xl font-bold text-navy-900 mb-4">Sign up and get 10% off your first order</h3>
              <Link to="/register" className="inline-flex items-center gap-2 bg-navy-900 text-white font-semibold px-6 py-3 rounded-full hover:bg-navy-800 transition-colors">
                Create an account <ArrowRight size={16} />
              </Link>
            </div>
            <img
              src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?fm=jpg&q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="hidden md:block h-full w-full object-cover max-h-80"
            />
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionHeading eyebrow="Just landed" title="New arrivals" viewAllLink="/shop?newArrival=true" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newLoading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : newArrivalsData?.products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>

      {/* TRENDING */}
      <section className="bg-navy-900/[0.02] dark:bg-white/[0.03] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading eyebrow="What's hot" title="Trending now" viewAllLink="/shop?sort=popularity" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {trendingLoading
              ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : trendingData?.products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      </section>

      {/* TOP BRANDS */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionHeading eyebrow="Trusted names" title="Shop top brands" />
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {['Nova', 'AeroTech', 'Vector', 'Heritage & Co.', 'AirGlide', 'Lumière'].map((brand) => (
            <Link
              key={brand}
              to={`/shop?brand=${encodeURIComponent(brand)}`}
              className="flex items-center justify-center h-20 rounded-xl border border-navy-900/10 dark:border-white/10 text-navy-900/60 dark:text-white/60 text-sm font-semibold hover:border-gold-500 hover:text-gold-600 dark:hover:text-gold-400 transition-colors text-center px-2"
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-navy-900 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading eyebrow="From our customers" title="What people are saying" />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/5 rounded-xl2 p-6 border border-white/10">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={16} className={s < t.rating ? 'fill-gold-500 text-gold-500' : 'text-white/20'} />
                  ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                <p className="text-white font-semibold text-sm">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
