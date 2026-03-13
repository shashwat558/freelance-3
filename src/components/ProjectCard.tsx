'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Project } from '@/types';
import Image from 'next/image';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`} className="group block mb-12">
      <div className="relative overflow-hidden aspect-[4/3] bg-stone-100 dark:bg-stone-900 mb-6 rounded-none">
        <Image
          src={`https://placehold.co/1200x900?text=${encodeURIComponent(project.name)}`}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-700 ease-[0.33, 1, 0.68, 1] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-colors duration-500" />
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-stone-200 dark:border-stone-800 pb-4 group-hover:border-black dark:group-hover:border-white transition-colors duration-500">
         <div>
            <h3 className="text-2xl md:text-3xl font-serif font-light text-stone-900 dark:text-stone-100 group-hover:italic transition-all duration-300">
               {project.name}
            </h3>
            <span className="text-xs font-bold uppercase tracking-widest text-stone-500 mt-2 block">
               {project.type} — {project.year}
            </span>
         </div>
         <span className="text-sm font-medium text-stone-400 mt-2 md:mt-0">{project.location}</span>
      </div>
    </Link>
  );
}
