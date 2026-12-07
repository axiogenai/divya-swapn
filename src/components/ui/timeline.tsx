"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { cn } from "@/lib/utils";

const timelineVariants = cva("relative flex flex-col", {
  variants: {
    variant: {
      default: "gap-4",
      compact: "gap-2",
      spacious: "gap-0",
    },
    orientation: {
      vertical: "flex-col",
      horizontal: "flex-row",
    },
  },
  defaultVariants: {
    variant: "default",
    orientation: "vertical",
  },
});

const timelineItemVariants = cva("relative flex gap-4", {
  variants: {
    orientation: {
      vertical: "flex-col",
      horizontal: "min-w-64 shrink-0 flex-col",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

const timelineConnectorVariants = cva("", {
  variants: {
    orientation: {
      vertical: "w-full",
      horizontal: "absolute top-[19px] left-10 h-px w-[calc(100%-0.5rem)] origin-left",
    },
    status: {
      default: "bg-[#e2dccb]",
      completed: "bg-[#4e7a25]",
      active: "bg-[#8eb83e]",
      pending: "bg-[#e2dccb]",
      error: "bg-red-500/70",
    },
  },
  defaultVariants: {
    orientation: "vertical",
    status: "default",
  },
});

const timelineIconVariants = cva(
  "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300",
  {
    variants: {
      status: {
        default: "border-[#dfd8c5] bg-[#faf9f5] text-[#5b6c5f]",
        completed: "border-[#3c621c] bg-[#4e7a25] text-white",
        active: "border-[#0d2316] bg-[#0d2316] text-white",
        pending: "border-[#e2dccb] bg-[#f4f1e6] text-[#848f87]",
        error: "border-red-600 bg-red-600 text-white",
      },
    },
    defaultVariants: {
      status: "default",
    },
  },
);

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string | Date;
  status?: "default" | "completed" | "active" | "pending" | "error";
  icon?: React.ReactNode;
  color?: string;
  content?: React.ReactNode;
  metadata?: Record<string, unknown>;
}

export interface TimelineProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "content">,
    VariantProps<typeof timelineVariants> {
  items: TimelineItem[];
  className?: string;
  showConnectors?: boolean;
  showTimestamps?: boolean;
  timestampPosition?: "top" | "bottom" | "inline";
  tone?: "light" | "dark";
  onActiveIndexChange?: (index: number) => void;
}

function formatTimestamp(timestamp: string | Date): string {
  if (!timestamp) return "";
  if (typeof timestamp === "string") {
    if (/^\d{4}(\s.*)?$/.test(timestamp.trim())) {
      return timestamp;
    }
    const parsed = new Date(timestamp);
    if (Number.isNaN(parsed.getTime())) {
      return timestamp;
    }
    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }
  return timestamp.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Bare Foundation Icon — zero background, zero box, zero circle, zero ring.
 * Dormant in muted stone before scroll reaches it; transitions smoothly into
 * its own signature color once scrolled near & reached.
 */
function FoundationSealMarker({
  isRevealed,
  isCurrentFrontier,
  icon,
  color = "#4e7a25",
  tone = "light",
}: {
  isRevealed: boolean;
  isCurrentFrontier: boolean;
  icon?: React.ReactNode;
  color?: string;
  tone?: "light" | "dark";
}) {
  const dormantColor = tone === "dark" ? "rgba(255,255,255,0.4)" : "#b8b2a4";
  return (
    <motion.div
      initial={false}
      animate={{
        scale: isRevealed ? (isCurrentFrontier ? 1.18 : 1.04) : 0.85,
        opacity: isRevealed ? 1 : 0.45,
        color: isRevealed ? color : dormantColor,
      }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      style={{
        filter: isRevealed
          ? `drop-shadow(0 3px 8px ${color}33)`
          : "none",
      }}
      className="relative z-10 flex shrink-0 items-center justify-center py-1"
    >
      {icon || (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12h6" />
          <path d="M12 9v6" />
        </svg>
      )}
    </motion.div>
  );
}

/**
 * Sweeping S-curve ("snake") connector between alternating left & right milestones.
 * On md+ screens, sweeps from x=22% to x=78% (or vice versa) in a smooth Bezier S-bend.
 * On mobile, draws a gentle curved S-vine on the left rail.
 */
function SnakeCurveConnector({
  fromLeft,
  isActive,
  tone = "light",
}: {
  fromLeft: boolean;
  isActive: boolean;
  tone?: "light" | "dark";
}) {
  // Desktop coordinates inside 1000x120 viewBox:
  // Left column center ~220, Right column center ~780
  const desktopPath = fromLeft
    ? "M220 0 C220 64, 780 56, 780 120"
    : "M780 0 C780 64, 220 56, 220 120";
  const dormantStroke = tone === "dark" ? "rgba(255,255,255,0.28)" : "#e2dccb";
  const mobileActiveStroke = tone === "dark" ? "#b2dc52" : "#4e7a25";

  return (
    <div className="relative w-full py-1" aria-hidden="true">
      {/* Desktop S-Curve Snake */}
      <svg
        viewBox="0 0 1000 120"
        fill="none"
        preserveAspectRatio="none"
        className="hidden h-24 w-full md:block lg:h-28"
      >
        <path
          d={desktopPath}
          stroke={dormantStroke}
          strokeWidth="2"
          strokeDasharray="5 6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <motion.path
          d={desktopPath}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: isActive ? 1 : 0 }}
          transition={{
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1],
          }}
          stroke={tone === "dark" ? "#b2dc52" : "url(#snake-vine-grad)"}
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Mobile Curved S-Vine */}
      <svg
        viewBox="0 0 44 64"
        fill="none"
        preserveAspectRatio="none"
        className="h-14 w-11 md:hidden"
      >
        <path
          d="M22 0 C34 18, 10 46, 22 64"
          stroke={dormantStroke}
          strokeWidth="1.75"
          strokeDasharray="4 4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <motion.path
          d="M22 0 C34 18, 10 46, 22 64"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: isActive ? 1 : 0 }}
          transition={{
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1],
          }}
          stroke={mobileActiveStroke}
          strokeWidth="2.25"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export function Timeline({
  items,
  className,
  variant,
  orientation = "vertical",
  showConnectors = true,
  showTimestamps = true,
  timestampPosition = "top",
  tone = "light",
  onActiveIndexChange,
  ...props
}: TimelineProps) {
  const isHorizontal = orientation === "horizontal";
  const isDark = tone === "dark";
  const containerRef = React.useRef<HTMLDivElement>(null);
  const lastActiveRef = React.useRef(0);

  const [unlockedCount, setUnlockedCount] = React.useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 65%", "end 72%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isHorizontal || items.length <= 1) return;
    const stepSize = 0.85 / Math.max(1, items.length - 1);
    const nextCount = Math.min(
      items.length,
      Math.max(1, Math.floor(latest / stepSize) + 1),
    );
    const nextActive = Math.max(0, nextCount - 1);
    if (nextActive !== lastActiveRef.current) {
      lastActiveRef.current = nextActive;
      onActiveIndexChange?.(nextActive);
    }
    setUnlockedCount((prev) => (nextCount !== prev ? nextCount : prev));
  });

  const timelineContent = (
    <div
      ref={containerRef}
      className={cn(
        timelineVariants({ variant, orientation }),
        isHorizontal ? "pb-4" : "relative w-full",
      )}
    >
      {/* Shared gradient definition for all snake segments */}
      {!isHorizontal && (
        <svg className="h-0 w-0 overflow-hidden" aria-hidden="true">
          <defs>
            <linearGradient
              id="snake-vine-grad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#3c621c" />
              <stop offset="50%" stopColor="#4e7a25" />
              <stop offset="100%" stopColor="#9fc74c" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {items.map((item, index) => {
        const isRevealed = isHorizontal ? true : index < unlockedCount;
        const isCurrentFrontier = isHorizontal
          ? item.status === "active"
          : index === unlockedCount - 1;
        const isLeft = index % 2 === 0;
        const nextIsRevealed = index + 1 < unlockedCount;

        if (isHorizontal) {
          return (
            <div
              key={item.id}
              className={cn(timelineItemVariants({ orientation }))}
            >
              {showConnectors && index < items.length - 1 && (
                <div
                  className={cn(
                    timelineConnectorVariants({
                      orientation,
                      status: item.status,
                    }),
                  )}
                />
              )}
              <FoundationSealMarker
                isRevealed={true}
                isCurrentFrontier={isCurrentFrontier}
                icon={item.icon}
                color={item.color}
              />
              <div className="mt-3 flex min-w-0 flex-1 flex-col gap-1.5 rounded-2xl border border-[#e5dfd0] bg-white p-5">
                {showTimestamps && item.timestamp && (
                  <time className="font-hero-display text-2xl text-[#142218]">
                    {formatTimestamp(item.timestamp)}
                  </time>
                )}
                <h3 className="text-base font-extrabold text-[#142218]">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-sm text-[#4f5d53]">{item.description}</p>
                )}
                {item.content && <div className="mt-1">{item.content}</div>}
              </div>
            </div>
          );
        }

        return (
          <React.Fragment key={item.id}>
            {/* Alternating Left / Right Milestone Row */}
            <div
              className={cn(
                "flex w-full items-start gap-4 md:gap-0",
                isLeft ? "md:justify-start" : "md:justify-end",
              )}
            >
              <div
                className={cn(
                  "flex w-full items-start gap-4 md:w-[44%] md:flex-col md:items-center md:gap-3",
                )}
              >
                {/* Foundation Seal Marker anchored at top-center of column on md+ */}
                <FoundationSealMarker
                  isRevealed={isRevealed}
                  isCurrentFrontier={isCurrentFrontier}
                  icon={item.icon}
                  color={item.color}
                  tone={tone}
                />

                {/* Open Editorial Content (Zero Card / Zero Box) — strictly hidden until scroll reaches this milestone */}
                <motion.div
                  initial={false}
                  animate={
                    isRevealed
                      ? {
                          opacity: 1,
                          y: 0,
                          filter: "blur(0px)",
                        }
                      : {
                          opacity: 0,
                          y: 28,
                          filter: "blur(5px)",
                        }
                  }
                  transition={{
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  aria-hidden={!isRevealed}
                  className={cn(
                    "flex min-w-0 flex-1 flex-col gap-2 pt-1 md:w-full md:items-center md:text-center",
                    !isRevealed && "pointer-events-none select-none",
                  )}
                >
                  {/* Top Year & Metric Header */}
                  {showTimestamps &&
                    timestampPosition === "top" &&
                    item.timestamp && (
                      <div className="flex flex-wrap items-baseline gap-2.5 md:justify-center">
                        <span
                          className={cn(
                            "font-mono text-[10px] font-bold uppercase tracking-[0.2em]",
                            isDark ? "text-[#b2dc52]/85" : "text-[#849187]",
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <time
                          className={cn(
                            "font-hero-display text-3xl leading-none sm:text-[2.1rem]",
                            isDark
                              ? "text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.55)]"
                              : "text-[#142218]",
                          )}
                        >
                          {formatTimestamp(item.timestamp)}
                        </time>
                      </div>
                    )}

                  {/* Title and Inline Timestamp */}
                  <div className="flex items-start justify-between gap-2 md:justify-center">
                    <h3
                      className={cn(
                        "text-lg font-extrabold tracking-tight sm:text-xl",
                        isDark
                          ? "text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.55)]"
                          : "text-[#142218]",
                      )}
                    >
                      {item.title}
                    </h3>
                    {showTimestamps &&
                      timestampPosition === "inline" &&
                      item.timestamp && (
                        <time
                          className={cn(
                            "shrink-0 font-mono text-xs font-semibold",
                            isDark ? "text-[#b2dc52]" : "text-[#5f7d3a]",
                          )}
                        >
                          {formatTimestamp(item.timestamp)}
                        </time>
                      )}
                  </div>

                  {/* Description */}
                  {item.description && (
                    <p
                      className={cn(
                        "max-w-sm text-sm leading-relaxed sm:text-[15px]",
                        isDark
                          ? "text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]"
                          : "text-[#4f5d53]",
                      )}
                    >
                      {item.description}
                    </p>
                  )}

                  {/* Metric / Custom Content */}
                  {item.content && <div className="mt-1">{item.content}</div>}

                  {/* Timestamp - Bottom */}
                  {showTimestamps &&
                    timestampPosition === "bottom" &&
                    item.timestamp && (
                      <time
                        className={cn(
                          "font-mono text-xs font-semibold",
                          isDark ? "text-[#b2dc52]" : "text-[#5f7d3a]",
                        )}
                      >
                        {formatTimestamp(item.timestamp)}
                      </time>
                    )}
                </motion.div>
              </div>
            </div>

            {/* Sweeping S-Curve Snake Connector to Next Milestone */}
            {showConnectors && index < items.length - 1 && (
              <SnakeCurveConnector
                fromLeft={isLeft}
                isActive={nextIsRevealed}
                tone={tone}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );

  if (isHorizontal) {
    return (
      <div className={cn("w-full overflow-x-auto", className)} {...props}>
        {timelineContent}
      </div>
    );
  }

  return (
    <div className={className} {...props}>
      {timelineContent}
    </div>
  );
}

export {
  timelineVariants,
  timelineItemVariants,
  timelineConnectorVariants,
  timelineIconVariants,
};
