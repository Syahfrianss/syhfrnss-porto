import { useLayoutEffect, useRef, type PointerEvent, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Gsap3DCardProps {
  as?: 'div' | 'article' | 'button' | 'a';
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  hoverScale?: number;
  hoverLift?: number;
  perspective?: number;
  revealOnScroll?: boolean;
  immediateReveal?: boolean;
  revealDelay?: number;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  target?: string;
  rel?: string;
  'aria-label'?: string;
}

export default function Gsap3DCard({
  as = 'div',
  children,
  className = '',
  maxTilt = 7,
  hoverScale = 1.015,
  hoverLift = -4,
  perspective = 1000,
  revealOnScroll = true,
  immediateReveal = false,
  revealDelay = 0,
  onClick,
  type = 'button',
  href,
  target,
  rel,
  'aria-label': ariaLabel,
}: Gsap3DCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const quickToRef = useRef<{
    rotateX: gsap.QuickToFunc;
    rotateY: gsap.QuickToFunc;
    y: gsap.QuickToFunc;
    scale: gsap.QuickToFunc;
  } | null>(null);
  const canHoverTiltRef = useRef(false);

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    canHoverTiltRef.current = !prefersReducedMotion && finePointer;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set(el, {
        transformPerspective: perspective,
        transformOrigin: 'center center',
      });

      quickToRef.current = {
        rotateX: gsap.quickTo(el, 'rotateX', { duration: 0.45, ease: 'power3.out' }),
        rotateY: gsap.quickTo(el, 'rotateY', { duration: 0.45, ease: 'power3.out' }),
        y: gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' }),
        scale: gsap.quickTo(el, 'scale', { duration: 0.45, ease: 'power3.out' }),
      };

      if (immediateReveal) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24, rotateX: 7, scale: 0.97, transformPerspective: perspective },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.85,
            delay: revealDelay,
            ease: 'expo.out',
          }
        );
      } else if (revealOnScroll) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28, rotateX: 8, scale: 0.97, transformPerspective: perspective },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.8,
            delay: revealDelay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, cardRef);

    return () => {
      quickToRef.current = null;
      ctx.revert();
    };
  }, [perspective, revealOnScroll, immediateReveal, revealDelay]);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    // Update cursor spotlight CSS variables
    el.style.setProperty('--spot-x', `${relX}px`);
    el.style.setProperty('--spot-y', `${relY}px`);

    if (!canHoverTiltRef.current || !quickToRef.current || e.pointerType !== 'mouse') return;

    const normX = relX / rect.width - 0.5; // -0.5 .. 0.5
    const normY = relY / rect.height - 0.5; // -0.5 .. 0.5

    quickToRef.current.rotateY(normX * maxTilt * 2);
    quickToRef.current.rotateX(-normY * maxTilt * 2);
    quickToRef.current.y(hoverLift);
    quickToRef.current.scale(hoverScale);
  };

  const handlePointerLeave = () => {
    if (!quickToRef.current) return;
    quickToRef.current.rotateX(0);
    quickToRef.current.rotateY(0);
    quickToRef.current.y(0);
    quickToRef.current.scale(1);
  };

  const sharedClassName = `${className} will-change-transform`;

  if (as === 'button') {
    return (
      <button
        ref={(node) => {
          cardRef.current = node;
        }}
        type={type}
        onClick={onClick}
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={sharedClassName}
      >
        {children}
      </button>
    );
  }

  if (as === 'a') {
    return (
      <a
        ref={(node) => {
          cardRef.current = node;
        }}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={sharedClassName}
      >
        {children}
      </a>
    );
  }

  if (as === 'article') {
    return (
      <article
        ref={(node) => {
          cardRef.current = node;
        }}
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={sharedClassName}
      >
        {children}
      </article>
    );
  }

  return (
    <div
      ref={(node) => {
        cardRef.current = node;
      }}
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={sharedClassName}
    >
      {children}
    </div>
  );
}
