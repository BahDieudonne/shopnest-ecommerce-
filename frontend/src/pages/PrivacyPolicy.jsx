const sections = [
  { title: 'Information We Collect', body: 'We collect information you provide directly, such as your name, email, shipping address, and payment details, as well as data about how you use our site to improve your experience.' },
  { title: 'How We Use Your Information', body: 'Your information is used to process orders, communicate with you about your account, personalize your shopping experience, and improve our products and services.' },
  { title: 'Information Sharing', body: 'We do not sell your personal information. We share data only with service providers who help us operate our business, such as payment processors and shipping carriers, under strict confidentiality agreements.' },
  { title: 'Data Security', body: 'We use industry-standard encryption and security practices to protect your information, including password hashing and secure payment processing.' },
  { title: 'Your Rights', body: 'You can access, update, or delete your personal information at any time from your account settings, or by contacting our support team.' },
  { title: 'Cookies', body: 'We use cookies to keep you signed in, remember your cart, and understand how our site is used. You can control cookie preferences through your browser settings.' }
];

const PrivacyPolicy = () => (
  <div className="max-w-3xl mx-auto px-4 py-16">
    <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900 dark:text-white mb-2">Privacy Policy</h1>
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

export default PrivacyPolicy;
