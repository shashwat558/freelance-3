'use client';

import { motion } from 'framer-motion';
import React, { useState } from 'react';

const services = [
  { 
    title: "Architectural Design", 
    description: "Creating sustainable structures that harmonize with their environment.",
    image: "https://placehold.co/600x400/222/FFF?text=Architecture" 
  },
  { 
    title: "Interior Design", 
    description: "Crafting interior spaces that reflect functionality and aesthetic beauty.",
    image: "https://placehold.co/600x400/333/FFF?text=Interior" 
  },
  { 
    title: "Landscape Design", 
    description: "Integrating natural elements to create serene outdoor experiences.",
    image: "https://placehold.co/600x400/444/FFF?text=Landscape" 
  },
  { 
    title: "Urban Design", 
    description: "Planning inclusive communities with a focus on livability and growth.",
    image: "https://placehold.co/600x400/555/FFF?text=Urban" 
  },
  { 
    title: "BIM Designing", 
    description: "Utilizing advanced modeling for precise and efficient project execution.",
    image: "https://placehold.co/600x400/666/FFF?text=BIM" 
  }
];

export default function InteractiveServices() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 md:px-12 max-w-[1920px] mx-auto w-full cursor-default">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 self-start sticky top-32">
          <h2 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-8">Our Expertise</h2>
          <p className="text-2xl font-light text-stone-600 dark:text-stone-400 mb-8 max-w-xs">
            Comprehensive design solutions tailored to unique challenges.
          </p>
          <motion.div 
            className="w-full aspect-video rounded-lg overflow-hidden hidden lg:block bg-stone-100 dark:bg-stone-900"
            initial={false}
          >
             {hoveredIndex !== null && (
               <motion.img 
                 key={services[hoveredIndex].title}
                 src={services[hoveredIndex].image}
                 initial={{ opacity: 0, scale: 1.1 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0 }}
                 transition={{ duration: 0.4 }}
                 className="w-full h-full object-cover grayscale"
                 alt={services[hoveredIndex].title}
               />
             )}
          </motion.div>
        </div>
        
        <div className="lg:col-span-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group border-b border-stone-200 dark:border-stone-800 py-12 hover:pl-8 transition-all duration-500"
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                <h3 className="text-4xl md:text-5xl font-serif text-stone-900 dark:text-stone-100 group-hover:text-stone-500 transition-colors">
                  {service.title}
                </h3>
                <span className="text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Write Details —
                </span>
              </div>
              <p className="mt-4 text-lg text-stone-500 dark:text-stone-400 max-w-lg opacity-0 h-0 overflow-hidden group-hover:opacity-100 group-hover:h-auto transition-all duration-500">
                 {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
