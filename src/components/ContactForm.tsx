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
    if (status === 'loading') return;
    
    setStatus('loading');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    
    // Reset status after 3 seconds
    setTimeout(() => setStatus('idle'), 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.form 
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      onSubmit={handleSubmit} 
      className="w-full space-y-8"
    >
      <div className="space-y-8">
        <motion.div variants={itemVariants} className="group relative">
          <input
            type="text"
            id="name"
            placeholder=" "
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="peer block w-full border-b border-stone-300 bg-transparent py-4 text-lg text-stone-900 focus:border-stone-900 focus:outline-none dark:border-stone-700 dark:text-stone-100 dark:focus:border-stone-100 transition-colors"
          />
          <label 
            htmlFor="name" 
            className="absolute left-0 top-4 z-10 origin-[0] -translate-y-7 scale-75 transform text-xs uppercase tracking-widest text-stone-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-7 peer-focus:scale-75 dark:text-stone-400"
          >
            Name
          </label>
        </motion.div>

        <motion.div variants={itemVariants} className="group relative">
          <input
            type="email"
            id="email"
            placeholder=" "
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="peer block w-full border-b border-stone-300 bg-transparent py-4 text-lg text-stone-900 focus:border-stone-900 focus:outline-none dark:border-stone-700 dark:text-stone-100 dark:focus:border-stone-100 transition-colors"
          />
          <label 
            htmlFor="email" 
            className="absolute left-0 top-4 z-10 origin-[0] -translate-y-7 scale-75 transform text-xs uppercase tracking-widest text-stone-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-7 peer-focus:scale-75 dark:text-stone-400"
          >
            Email
          </label>
        </motion.div>

        <motion.div variants={itemVariants} className="group relative">
          <textarea
            id="message"
            rows={4}
            placeholder=" "
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="peer block w-full resize-none border-b border-stone-300 bg-transparent py-4 text-lg text-stone-900 focus:border-stone-900 focus:outline-none dark:border-stone-700 dark:text-stone-100 dark:focus:border-stone-100 transition-colors"
          />
           <label 
            htmlFor="message" 
            className="absolute left-0 top-4 z-10 origin-[0] -translate-y-7 scale-75 transform text-xs uppercase tracking-widest text-stone-500 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-7 peer-focus:scale-75 dark:text-stone-400"
          >
            Message
          </label>
        </motion.div>
      </div>
      
      <motion.div variants={itemVariants} className="pt-4">
        <button
          type="submit"
          disabled={status !== 'idle'}
          className="group relative inline-flex w-full md:w-auto items-center justify-center overflow-hidden rounded-full bg-stone-900 px-8 py-4 text-white hover:bg-stone-800 disabled:opacity-70 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
        >
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.5, opacity: 1 }}
            transition={{ duration: 0.4 }}
          />
          <span className="relative flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
             {status === 'loading' ? (
                <>
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending...
                </>
             ) : status === 'success' ? (
                <>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Sent Successfully
                </>
             ) : (
                <>
                  Send Message
                  <svg className="ml-1 h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
             )}
          </span>
        </button>
      </motion.div>

       <AnimatePresence>
        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <p className="text-stone-600 dark:text-stone-400 text-sm mt-4 font-light italic">
              Thank you for reaching out. We will get back to you within 24 hours.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  );
}
