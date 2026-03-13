'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function CreativeHero() {
  const containerRef = useRef(null);
  
  // Parallax effect for text
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-stone-50 dark:bg-[#0a0a0a] flex flex-col justify-between pt-32 pb-12 px-6 md:px-12 border-b border-stone-200 dark:border-stone-800">
      
      {/* Background Architecture Lines - Subtle */}
      <div className="absolute inset-0 w-full h-full pointer-events-none opacity-20 dark:opacity-10">
         <div className="absolute left-1/4 h-full w-[1px] bg-stone-400" />
         <div className="absolute left-3/4 h-full w-[1px] bg-stone-400" />
         <div className="absolute top-1/2 w-full h-[1px] bg-stone-400" />
      </div>

      {/* Main Content */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 h-full flex flex-col justify-center"
      >
        <div className="max-w-[1920px] mx-auto w-full px-4 md:px-0">
           <div className="overflow-hidden pb-4 md:pb-8">
             <motion.h1 
               initial={{ y: "100%" }}
               animate={{ y: 0 }}
               transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }} 
               className="text-[14vw] md:text-[13vw] leading-[0.85] font-serif font-medium tracking-tighter text-stone-900 dark:text-stone-100 pl-1"
             >
               Studio
             </motion.h1>
           </div>
           
           <div className="overflow-hidden flex justify-end pb-4 md:pb-8 pr-1 md:pr-4">
             <motion.h1 
               initial={{ y: "100%" }}
               animate={{ y: 0 }}
               transition={{ duration: 1.2, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
               className="text-[14vw] md:text-[13vw] leading-[0.85] font-serif font-light italic text-stone-400 dark:text-stone-600 pr-2 md:pr-6"
             >
               Atmorph
             </motion.h1>
           </div>
        </div>
      </motion.div>

      {/* Footer Info */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-end max-w-[1920px] mx-auto w-full">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
         >
            <span className="block text-xs uppercase tracking-widest text-stone-400 mb-2">Location</span>
            <p className="text-sm font-medium">Bhopal, India</p>
         </motion.div>

         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
         >
            <span className="block text-xs uppercase tracking-widest text-stone-400 mb-2">Discipline</span>
            <p className="text-sm font-medium">Architecture & Interior</p>
         </motion.div>

         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 1.0, duration: 0.8, ease: "easeOut" }}
           className="hidden md:block"
         >
            <span className="block text-xs uppercase tracking-widest text-stone-400 mb-2">Est.</span>
            <p className="text-sm font-medium">2020</p>
         </motion.div>
         
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
           className="flex justify-end"
         >
            <div className="animate-bounce p-4 rounded-full">
               <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 0V12M6 12L1 7M6 12L11 7" stroke="currentColor" strokeWidth="1.5"/>
               </svg>
            </div>
         </motion.div>
      </div>
    </section>
  );
}
