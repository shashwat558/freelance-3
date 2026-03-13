'use client';

import { motion, useScroll, useTransform, useSpring, useMotionValue, useVelocity, useAnimationFrame } from 'framer-motion';
import { useRef } from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  baseVelocity: number;
  className?: string;
}

function MarqueeItem({ children, baseVelocity = 100, className }: MarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const directionFactor = useRef<number>(1);

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap">
      <motion.div className={`flex whitespace-nowrap flex-nowrap ${className}`} style={{ x }}>
        {Array.from({ length: 4 }).map((_, i) => (
           <span key={i} className="block mr-12">{children}</span>
        ))}
      </motion.div>
    </div>
  );
}

export default function InteractiveMarquee() {
  return (
    <div className="py-12 border-y border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 overflow-hidden">
      <MarqueeItem baseVelocity={-2} className="text-[8vw] font-serif leading-none uppercase text-stone-300 dark:text-stone-700">
        Architecture — Interior — Urban — Design — Landscape —
      </MarqueeItem>
      <MarqueeItem baseVelocity={2} className="text-[8vw] font-serif leading-none uppercase text-stone-900 dark:text-stone-100 mt-[-2vw] mix-blend-exclusion">
        Creative — Solution — Innovative — Space — Timeless —
      </MarqueeItem>
    </div>
  );
}
