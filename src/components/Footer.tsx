import Link from 'next/link';
import { studioData } from '@/data/studio';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-100 dark:bg-stone-950 pt-24 pb-12 px-6 md:px-12 border-t border-stone-200 dark:border-stone-900">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 lg:gap-24 mb-24">
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="text-4xl md:text-6xl font-serif text-stone-900 dark:text-stone-100 mb-8 block hover:opacity-80 transition-opacity">
              {studioData.name}
            </Link>
            <p className="text-stone-500 dark:text-stone-400 text-lg md:text-xl font-light max-w-md leading-relaxed">
              {studioData.tagline}
            </p>
          </div>
          
          <div className="col-span-1">
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-8">Studio</h4>
            <ul className="space-y-4 text-stone-600 dark:text-stone-300 font-light">
              <li><Link href="/projects" className="hover:text-stone-900 dark:hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/about" className="hover:text-stone-900 dark:hover:text-white transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-stone-900 dark:hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-8">Connect</h4>
             <ul className="space-y-4 text-stone-600 dark:text-stone-300 font-light">
               <li>
                  <a href={`mailto:${studioData.contact.email}`} className="hover:text-stone-900 dark:hover:text-white transition-colors">
                    {studioData.contact.email}
                  </a>
               </li>
               <li>
                 <a href={studioData.social_media.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-stone-900 dark:hover:text-white transition-colors">
                   Instagram
                 </a>
               </li>
               <li>
                 <a href={studioData.social_media.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-stone-900 dark:hover:text-white transition-colors">
                   LinkedIn
                 </a>
               </li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-end border-t border-stone-200 dark:border-stone-900 pt-12 text-xs uppercase tracking-widest text-stone-400">
          <p>&copy; {currentYear} {studioData.name}</p>
          <p className="mt-4 md:mt-0">Design & Architecture</p>
        </div>
      </div>
    </footer>
  );
}
