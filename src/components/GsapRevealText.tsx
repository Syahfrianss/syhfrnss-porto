import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GsapRevealTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  immediate?: boolean;
  stagger?: number;
  delay?: number;
}

export default function GsapRevealText({
  text,
  as: Tag = 'h2',
  className = '',
  immediate = false,
  stagger = 0.042,
  delay = 0,
}: GsapRevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('.gsap-word-inner');
      if (words.length === 0) return;

      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.95,
        delay,
        stagger,
        ease: 'power4.out',
        clearProps: 'filter,transform',
      };

      if (!immediate) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      }

      gsap.fromTo(
        words,
        { yPercent: 72, opacity: 0, filter: 'blur(6px)' },
        animConfig
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text, immediate, stagger, delay]);

  const words = text.split(' ');

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.26em] last:mr-0"
          >
            <span className="gsap-word-inner inline-block will-change-transform">
              {word}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
