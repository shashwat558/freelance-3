'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    
    // Reset status after 3 seconds
    setTimeout(() => setStatus('idle'), 3000);
  };

  const inputClasses = "block w-full py-4 bg-transparent border-b border-stone-300 dark:border-stone-800 focus:border-stone-900 dark:focus:border-stone-100 outline-none transition-colors duration-300 text-lg placeholder-stone-400 font-light text-stone-900 dark:text-stone-100";
  const labelClasses = "block text-xs uppercase tracking-widest text-stone-500 mb-1 mt-6";

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div>
        <label htmlFor="name" className={labelClasses}>Name</label>
        <input
          type="text"
          id="name"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="email" className={labelClasses}>Email</label>
        <input
          type="email"
          id="email"
          placeholder="Email Address"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="message" className={labelClasses}>Message</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your project..."
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={`${inputClasses} resize-none`}
        />
      </div>
      
      <div className="pt-12">
        <button
          type="submit"
          disabled={status !== 'idle'}
          className="group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 bg-stone-900 dark:bg-stone-50 transition-all hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto min-w-[200px]"
        >
          <span className="relative text-xs uppercase tracking-widest text-white dark:text-stone-900 transition-colors duration-300 group-hover:text-white dark:group-hover:text-stone-900 font-bold">
             {status === 'loading' ? 'Sending...' : status === 'success' ? 'Message Sent' : 'Send Message'}
          </span>
        </button>
      </div>

       <AnimatePresence>
        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-stone-600 dark:text-stone-400 text-sm mt-6 font-light italic"
          >
            Thank you. We will be in touch shortly.
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
