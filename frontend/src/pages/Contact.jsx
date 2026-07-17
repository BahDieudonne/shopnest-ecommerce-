import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you within 24 hours.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900 dark:text-white mb-3">Get in Touch</h1>
        <p className="text-navy-900/60 dark:text-white/60">We'd love to hear from you. Reach out with any questions or feedback.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          {[
            { icon: Mail, title: 'Email us', detail: 'support@shopnest.com' },
            { icon: Phone, title: 'Call us', detail: '+237 6XX XXX XXX' },
            { icon: MapPin, title: 'Visit us', detail: 'Bamenda, North-West, Cameroon' }
          ].map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-gold-600 dark:text-gold-400" />
              </div>
              <div>
                <p className="font-semibold text-sm text-navy-900 dark:text-white">{title}</p>
                <p className="text-sm text-navy-900/60 dark:text-white/60">{detail}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full h-12 px-4 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          <input required type="email" placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full h-12 px-4 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm" />
          <textarea required rows={5} placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-navy-900/10 dark:border-white/10 dark:bg-navy-800 dark:text-white text-sm resize-none" />
          <button type="submit" className="h-12 px-8 rounded-full bg-navy-900 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold text-sm">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
