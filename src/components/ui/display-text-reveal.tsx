'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, type CSSProperties } from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils';

const DEFAULT_HEADING_LINES = ['Divyaswapn'];

export interface DisplayTextRevealProps {
  /** Large display words revealed character-by-character from the center. */
  headingLines?: string[];
  /** Play the reveal when scrolled into view and reverse when scrolling out. Defaults to true. */
  revealOnScroll?: boolean;
  /** Controlled reveal override. */
  revealed?: boolean;
  /** Fade the lower portion smoothly downward into transparency. Defaults to false. */
  fadeBottom?: boolean;
  /** Extra CSS classes on the container wrapper. */
  className?: string;
  /** Extra CSS classes on each heading element. */
  headingClassName?: string;
  /** CSS font-size expression (supports container units `cqw`). */
  fontSize?: string;
}

/** Nearest scrollable container (returns null for document scrolling so viewport is used). */
function getScrollParent(node: HTMLElement | null): HTMLElement | null {
  let el = node?.parentElement ?? null;
  while (el && el !== document.body && el !== document.documentElement) {
    const overflowY = getComputedStyle(el).overflowY;
    if (
      (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
      el.scrollHeight > el.clientHeight
    ) {
      return el;
    }
    el = el.parentElement;
  }
  return null;
}

export function DisplayTextReveal({
  headingLines = DEFAULT_HEADING_LINES,
  revealOnScroll = true,
  revealed,
  fadeBottom = false,
  className,
  headingClassName,
  fontSize = 'clamp(2.2rem, 8.5cqw, 6.5rem)',
}: DisplayTextRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const animateInRef = useRef<() => void>(() => {});
  const animateOutRef = useRef<() => void>(() => {});

  const sig = useMemo(
    () => JSON.stringify({ headingLines, revealOnScroll }),
    [headingLines, revealOnScroll],
  );

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const chars = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-af-char]'));
    if (chars.length === 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animateIn = () => {
      if (reducedMotion) {
        gsap.set(chars, { yPercent: 0 });
        return;
      }
      gsap.to(chars, {
        yPercent: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: { each: 0.04, from: 'center' },
        overwrite: true,
      });
    };

    const animateOut = () => {
      if (reducedMotion) return;
      gsap.to(chars, {
        yPercent: 125,
        duration: 0.4,
        ease: 'power2.in',
        stagger: { each: 0.01, from: 'center' },
        overwrite: true,
      });
    };

    animateInRef.current = animateIn;
    animateOutRef.current = animateOut;

    const maskAll = () => {
      gsap.set(chars, { yPercent: 125 });
    };
    const showAll = () => {
      gsap.set(chars, { yPercent: 0 });
    };

    let observer: IntersectionObserver | null = null;

    if (reducedMotion) {
      showAll();
    } else if (revealed !== undefined) {
      if (revealed) showAll();
      else maskAll();
    } else if (revealOnScroll) {
      maskAll();
      let isRevealed = false;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !isRevealed) {
              isRevealed = true;
              animateIn();
            } else if (!entry.isIntersecting && isRevealed) {
              isRevealed = false;
              animateOut();
            }
          }
        },
        { root: getScrollParent(root), threshold: 0.35 },
      );
      observer.observe(root);
    } else {
      showAll();
    }

    return () => {
      observer?.disconnect();
      gsap.killTweensOf(chars);
    };
  }, [sig, revealed, revealOnScroll]);

  useEffect(() => {
    if (revealed === undefined) return;
    if (revealed) animateInRef.current();
    else animateOutRef.current();
  }, [revealed]);

  const fadeMaskStyle: CSSProperties | undefined = fadeBottom
    ? {
        maskImage:
          'linear-gradient(to bottom, rgba(0, 0, 0, 1) 42%, rgba(0, 0, 0, 0.72) 72%, rgba(0, 0, 0, 0.22) 92%, rgba(0, 0, 0, 0) 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, rgba(0, 0, 0, 1) 42%, rgba(0, 0, 0, 0.72) 72%, rgba(0, 0, 0, 0.22) 92%, rgba(0, 0, 0, 0) 100%)',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskSize: '100% 100%',
        WebkitMaskSize: '100% 100%',
      }
    : undefined;

  return (
    <div
      ref={rootRef}
      style={fadeMaskStyle}
      className={cn(
        'pointer-events-none flex w-full items-end justify-center gap-4 select-none',
        fadeBottom && 'pb-3',
        className,
      )}
    >
      {headingLines.map((word, wi) => (
        <h2
          key={`${word}-${wi}`}
          aria-label={word}
          className={cn(
            'overflow-hidden pb-[0.15em] -mb-[0.15em] font-medium leading-none tracking-tight',
            headingClassName,
          )}
          style={{ fontSize }}
        >
          {Array.from(word).map((ch, ci) => (
            <span
              key={ci}
              data-af-char
              aria-hidden="true"
              className="inline-block will-change-transform"
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h2>
      ))}
    </div>
  );
}

export default DisplayTextReveal;
