const sections = [
  { title: 'Acceptance of Terms', body: 'By accessing or using ShopNest, you agree to be bound by these Terms & Conditions and our Privacy Policy.' },
  { title: 'Account Registration', body: 'You must provide accurate information when creating an account and are responsible for maintaining the confidentiality of your login credentials.' },
  { title: 'Orders and Payment', body: 'All orders are subject to availability and confirmation of the order price. We reserve the right to refuse or cancel any order for any reason, including suspected fraud.' },
  { title: 'Shipping and Delivery', body: 'Delivery times are estimates and not guaranteed. ShopNest is not liable for delays caused by carriers or circumstances beyond our control.' },
  { title: 'Returns and Refunds', body: 'Items may be returned within 30 days of delivery in original condition. Refunds are processed to the original payment method within 5-10 business days of receiving the return.' },
  { title: 'Limitation of Liability', body: 'ShopNest is not liable for any indirect, incidental, or consequential damages arising from your use of our site or products.' },
  { title: 'Changes to Terms', body: 'We may update these terms from time to time. Continued use of the site after changes constitutes acceptance of the updated terms.' }
];

const Terms = () => (
  <div className="max-w-3xl mx-auto px-4 py-16">
    <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900 dark:text-white mb-2">Terms &amp; Conditions</h1>
    <p className="text-sm text-navy-900/50 dark:text-white/50 mb-10">Last updated: January 2026</p>
    <div className="space-y-8">
      {sections.map((s) => (
        <div key={s.title}>
          <h2 className="font-semibold text-lg text-navy-900 dark:text-white mb-2">{s.title}</h2>
          <p className="text-sm text-navy-900/60 dark:text-white/60 leading-relaxed">{s.body}</p>
        </div>
      ))}
    </div>
  </div>
);

export default Terms;
