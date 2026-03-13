import { studioData } from '@/data/studio';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';

export async function generateStaticParams() {
  return studioData.projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = studioData.projects.find((p) => p.id.toString() === id);

  if (!project) {
    notFound();
  }

  return (
    <article className="min-h-screen pt-40 px-6 md:px-12 max-w-[1920px] mx-auto pb-32">
      
      <AnimatedSection>
         <div className="flex flex-col gap-6 items-start mb-24 border-b border-stone-200 dark:border-stone-800 pb-12 w-full">
            <Link 
               href="/projects"
               className="text-xs uppercase font-bold tracking-[0.2em] text-stone-500 hover:text-black dark:hover:text-white transition-colors"
            >
               ← Back
            </Link>
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end w-full gap-12">
               <h1 className="text-[10vw] font-serif leading-none tracking-tight text-stone-900 dark:text-stone-100 mix-blend-difference">
                  {project.name}
               </h1>
               
               <div className="flex flex-col gap-2 min-w-[200px] text-right">
                  <span className="text-xs uppercase font-bold tracking-widest text-stone-400">Location</span>
                  <p className="text-xl font-light">{project.location}, {project.state}</p>
               </div>
            </div>
         </div>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-100 dark:bg-stone-900 mb-24">
          <Image
            src={`https://placehold.co/1920x1080?text=${encodeURIComponent(project.name)}`}
            alt={project.name}
            fill
            className="object-cover"
            priority
          />
        </div>
      </AnimatedSection>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32">
         <div className="lg:col-span-4 space-y-12 h-fit lg:sticky lg:top-32">
            <div className="border-t border-stone-200 dark:border-stone-800 pt-6">
               <h3 className="text-xs uppercase font-bold tracking-widest text-stone-400 mb-2">Year</h3>
               <p className="text-2xl font-serif">{project.year}</p>
            </div>
            <div className="border-t border-stone-200 dark:border-stone-800 pt-6">
               <h3 className="text-xs uppercase font-bold tracking-widest text-stone-400 mb-2">Type</h3>
               <p className="text-2xl font-serif">{project.type}</p>
            </div>
            <div className="border-t border-stone-200 dark:border-stone-800 pt-6">
               <h3 className="text-xs uppercase font-bold tracking-widest text-stone-400 mb-2">Service</h3>
               <p className="text-2xl font-serif">Architecture & Interior</p>
            </div>
         </div>
         
         <div className="lg:col-span-8">
            <h2 className="text-3xl md:text-5xl font-serif leading-tight text-stone-900 dark:text-stone-100 mb-12">
               Designed with a focus on sustainable architecture and modern aesthetics, capturing the essence of the surrounding environment.
            </h2>
            <div className="prose prose-xl prose-stone dark:prose-invert font-light max-w-none">
               <p>
                  Every project begins with a conversation—a dialogue between site and structure, client and architect. For {project.name}, we focused on creating spaces that breathe, utilizing natural light to carve volumes and texture.
               </p>
               <br/>
               <p>
                  The selection of materials reflects a commitment to longevity and tactile experience. Raw concrete meets warm timber, creating a duality that is both grounding and elevating. It is not just about building walls, but about framing views and moments.
               </p>
            </div>
         </div>
      </div>
    </article>
  );
}
