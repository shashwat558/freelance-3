'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { studioData } from '@/data/studio';

const navLinks = [
  { name: 'Index', href: '/' },
  { name: 'Works', href: '/projects' },
  { name: 'Studio', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 will-change-transform",
        scrolled 
          ? "py-3 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-stone-200 dark:border-stone-800" 
          : "py-6 md:py-8 bg-transparent"
      )}
    >
      <nav className="max-w-[1920px] mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="z-50 group">
          <span className="text-xl tracking-tight font-serif font-bold text-stone-900 dark:text-stone-100">
            {studioData.name.split(' ')[0]}
            <span className="text-stone-400 group-hover:text-stone-600 dark:group-hover:text-stone-200 transition-colors">
              {studioData.name.split(' ')[1]}
            </span>
          </span>
        </Link>
        
        {/* Desktop Interface */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="relative group text-sm font-medium uppercase tracking-widest text-stone-500 dark:text-stone-400 hover:text-black dark:hover:text-white transition-colors"
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 w-full h-[1px] bg-black dark:bg-white"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            ))}
          </div>
          <div className="w-[1px] h-6 bg-stone-300 dark:bg-stone-700 mx-2" />
          <ThemeToggle />
        </div>

        {/* Mobile Interface */}
        <div className="md:hidden z-50 flex items-center gap-4">
             <ThemeToggle />
             <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-1 text-stone-900 dark:text-white"
                aria-label="Toggle menu"
             >
                {isOpen ? <XMarkIcon className="w-6 h-6"/> : <Bars3Icon className="w-6 h-6"/>}
             </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white dark:bg-stone-950 flex flex-col justify-center px-8"
          >
             <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                  >
                    <Link 
                      href={link.href} 
                      className={clsx(
                        "text-5xl font-serif font-medium tracking-tight hover:italic transition-all",
                        pathname === link.href ? "text-black dark:text-white" : "text-stone-400 dark:text-stone-600"
                      )}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
             </div>
             
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.5 }}
               className="mt-12 pt-12 border-t border-stone-200 dark:border-stone-800"
             >
                <p className="text-sm text-stone-500 dark:text-stone-400 uppercase tracking-widest mb-4">Get in touch</p>
                <p className="text-lg text-stone-900 dark:text-stone-100">{studioData.contact.email}</p>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
