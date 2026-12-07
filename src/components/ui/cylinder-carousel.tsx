import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface CylinderCarouselImage {
  src: string;
  alt: string;
}

export interface CylinderCarouselProps {
  images: CylinderCarouselImage[];
  className?: string;
  /** Rotation speed in degrees per second (default: 12) */
  speed?: number;
  /** Edge fade background color to match parent surface (default: #F0F8F1) */
  fadeColor?: string;
}

function normalizeSignedAngle(deg: number): number {
  const mod = ((deg + 180) % 360 + 360) % 360 - 180;
  return mod;
}

/**
 * Full-width inverted (concave) 3D cylindrical carousel.
 * Viewers look from inside the curved wall so center items sit deeper
 * and outer items flare wider and closer toward both edges of the screen.
 */
export function CylinderCarousel({
  images,
  className,
  speed = 12,
  fadeColor = '#F0F8F1',
}: CylinderCarouselProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const drumRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartRotRef = useRef(0);
  const lastDragXRef = useRef(0);
  const lastDragTimeRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);
  const [stageWidth, setStageWidth] = useState(1440);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      setStageWidth(el.clientWidth || window.innerWidth);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isCompact = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;
  const itemWidth = isCompact
    ? 172
    : isTablet
      ? 200
      : Math.min(256, Math.max(216, Math.round(stageWidth * 0.175)));
  const itemHeight = Math.round(itemWidth * 0.92);
  const count = Math.max(images.length, 1);

  // Tight wide-angle perspective + recessed drum origin creates deep concave 3D sweep
  const slotArc = itemWidth * (isCompact ? 1.18 : 1.16);
  const minArcRadius = (slotArc * count) / (2 * Math.PI);
  const radius = Math.round(Math.max(stageWidth * 0.62, minArcRadius, isCompact ? 420 : 720));
  const perspective = Math.round(radius * 1.06);
  const drumOffsetZ = Math.round(radius * 0.44);
  const stepAngle = 360 / count;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.05) {
          rotationRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.06, dt);
        } else if (!prefersReducedMotion) {
          const activeSpeed = isHoveredRef.current ? speed * 0.2 : speed;
          rotationRef.current -= activeSpeed * dt;
        }
      }

      if (drumRef.current) {
        drumRef.current.style.transform = `translateZ(${drumOffsetZ}px) rotateY(${rotationRef.current.toFixed(3)}deg)`;
      }

      // Smoothly hide panels once they wrap past the visible forward concave arc
      for (let i = 0; i < count; i += 1) {
        const panel = itemRefs.current[i];
        if (!panel) continue;
        const absAngle = Math.abs(normalizeSignedAngle(i * stepAngle + rotationRef.current));
        let opacity = 1;
        if (absAngle >= 88) {
          opacity = 0;
        } else if (absAngle > 72) {
          opacity = 1 - (absAngle - 72) / 16;
        }
        panel.style.opacity = opacity.toFixed(3);
        panel.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [count, drumOffsetZ, speed, stepAngle]);

  if (images.length === 0) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartRotRef.current = rotationRef.current;
    lastDragXRef.current = e.clientX;
    lastDragTimeRef.current = performance.now();
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    // Concave inside-wall drag moves naturally opposite to convex outside drag
    const sensitivity = isCompact ? -0.22 : -0.14;
    rotationRef.current = dragStartRotRef.current + dx * sensitivity;

    const now = performance.now();
    const dt = Math.max((now - lastDragTimeRef.current) / 1000, 0.008);
    velocityRef.current = ((e.clientX - lastDragXRef.current) * sensitivity) / dt;
    lastDragXRef.current = e.clientX;
    lastDragTimeRef.current = now;
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const stageHeight = Math.round(itemHeight * 1.16);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        endDrag();
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={cn(
        'relative w-full select-none overflow-hidden py-6 sm:py-8',
        isDragging ? 'cursor-grabbing' : 'cursor-grab',
        className,
      )}
      style={{
        perspective: `${perspective}px`,
        touchAction: 'pan-y',
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Our Clientele cylinder showcase"
    >
      {/* Subtle hairline edge fades at viewport boundaries only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-12 lg:w-16"
        style={{
          background: `linear-gradient(to right, ${fadeColor} 0%, transparent 100%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-12 lg:w-16"
        style={{
          background: `linear-gradient(to left, ${fadeColor} 0%, transparent 100%)`,
        }}
      />

      {/* Inverted / Concave 3D Cylinder Stage */}
      <div
        className="relative mx-auto flex w-full items-center justify-center"
        style={{
          height: `${stageHeight}px`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          ref={drumRef}
          className="relative h-full w-full will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: `translateZ(${drumOffsetZ}px) rotateY(0deg)`,
          }}
        >
          {images.map((item, idx) => {
            const angle = idx * stepAngle;
            return (
              <figure
                key={`${item.src}-${idx}`}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="group absolute left-1/2 top-1/2 flex items-center justify-center"
                style={{
                  width: `${itemWidth}px`,
                  height: `${itemHeight}px`,
                  marginLeft: `-${itemWidth / 2}px`,
                  marginTop: `-${itemHeight / 2}px`,
                  transform: `rotateY(${angle}deg) translateZ(-${radius}px)`,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  title={item.alt}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.06]"
                />
              </figure>
            );
          })}
        </div>
      </div>
    </div>
  );
}
