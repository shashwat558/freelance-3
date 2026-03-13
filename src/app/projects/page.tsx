'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { studioData } from '@/data/studio';
import ProjectCard from '@/components/ProjectCard';
import clsx from 'clsx';

const filters = ["All", "Public", "Commercial", "Hospitality", "Residential"];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All"
    ? studioData.projects
    : studioData.projects.filter(p => p.type === activeFilter);

  return (
    <div className="pt-40 pb-32 px-6 md:px-12 max-w-[1920px] mx-auto min-h-screen">
      
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-stone-200 dark:border-stone-800 pb-12">
         <h1 className="text-[12vw] leading-[0.8] font-serif font-regular mix-blend-difference">
            All<br/>
            <span className="italic font-light text-stone-400">Works</span>
         </h1>
         
         <div className="flex flex-col items-end gap-6 mt-12 md:mt-0">
            <span className="text-sm font-bold uppercase tracking-widest text-stone-500">Filter By Type</span>
            <div className="flex flex-wrap gap-2 justify-end">
               {filters.map((filter) => (
                  <button
                     key={filter}
                     onClick={() => setActiveFilter(filter)}
                     className={clsx(
                        "px-4 py-2 text-sm font-medium uppercase tracking-wider rounded-full border transition-all duration-300",
                        activeFilter === filter 
                           ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white" 
                           : "bg-transparent text-stone-500 border-stone-200 dark:border-stone-800 hover:border-black dark:hover:border-white"
                     )}
                  >
                     {filter}
                  </button>
               ))}
            </div>
         </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredProjects.length === 0 && (
        <div className="min-h-[50vh] flex items-center justify-center text-stone-400 font-serif italic text-2xl">
           No projects found in this category.
        </div>
      )}
    </div>
  );
}
