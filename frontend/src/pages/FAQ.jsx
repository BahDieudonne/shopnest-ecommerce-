import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'How long does shipping take?', a: 'Standard shipping typically takes 3-5 business days. Orders over $100 qualify for free shipping. Expedited options are shown at checkout where available.' },
  { q: 'What is your return policy?', a: 'We offer a 30-day return window on most items in original condition. Start a return from your Order History page, or contact support for help.' },
  { q: 'How do I track my order?', a: 'Once your order ships, you can track its status any time from the Order History page in your account dashboard.' },
  { q: 'Do you ship internationally?', a: 'We currently ship within Cameroon and select neighboring countries. Check availability by entering your address at checkout.' },
  { q: 'What payment methods do you accept?', a: 'We accept major credit and debit cards, mobile money (MTN, Orange), and cash on delivery in supported areas.' },
  { q: 'How do I apply a coupon code?', a: 'Enter your coupon code in the cart page before checking out. The discount will be applied automatically if the code is valid.' },
  { q: 'Can I change or cancel my order?', a: 'Orders that are still pending or paid (not yet shipped) can be cancelled from the Order Details page. Once an order ships, it cannot be cancelled.' }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900 dark:text-white mb-2 text-center">Frequently Asked Questions</h1>
      <p className="text-navy-900/60 dark:text-white/60 text-center mb-12">Answers to the questions we hear most often.</p>

      <div className="space-y-3">
        {faqs.map((item, i) => (
          <div key={i} className="border border-navy-900/10 dark:border-white/10 rounded-xl2 overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <span className="font-medium text-sm text-navy-900 dark:text-white">{item.q}</span>
              <ChevronDown size={18} className={`text-navy-900/40 dark:text-white/40 transition-transform shrink-0 ml-4 ${openIndex === i ? 'rotate-180' : ''}`} />
            </button>
            {openIndex === i && (
              <div className="px-5 pb-5 text-sm text-navy-900/60 dark:text-white/60 leading-relaxed">{item.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
