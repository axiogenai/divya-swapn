import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';

export interface SimpleSelectOption {
  value: string;
  label: string;
}

interface SimpleSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: ReadonlyArray<string | SimpleSelectOption>;
  className?: string;
  size?: 'sm' | 'md';
  ariaLabel?: string;
}

export function SimpleSelect({
  value,
  onChange,
  options,
  className,
  size = 'md',
  ariaLabel,
}: SimpleSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const normalizedOptions: SimpleSelectOption[] = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt,
  );

  const selectedOption =
    normalizedOptions.find((opt) => opt.value === value) ?? normalizedOptions[0];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn('relative w-full', className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          'flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border bg-[#faf8f3] text-left font-medium text-[#142218] transition-colors outline-none',
          size === 'sm' ? 'px-3.5 py-2.5 text-xs' : 'px-3.5 py-2.5 text-sm',
          open
            ? 'border-[#4e7a25] bg-white'
            : 'border-[#dfd8c5] hover:border-[#bfb7a2]',
        )}
      >
        <span className="min-w-0 truncate">{selectedOption?.label}</span>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-[#5d6b60] transition-transform duration-200',
            open && 'rotate-180 text-[#4e7a25]',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 top-full z-50 mt-1.5 max-h-64 min-w-full w-max max-w-[min(320px,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-[#dfd8c5] bg-white p-1.5 shadow-[0_14px_34px_-10px_rgba(20,34,24,0.14)]"
          >
            {normalizedOptions.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li key={opt.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={cn(
                      'flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-colors',
                      size === 'sm' ? 'text-xs' : 'text-sm',
                      isSelected
                        ? 'bg-[#f4f1e6] font-bold text-[#142218]'
                        : 'font-medium text-[#4f5d53] hover:bg-[#faf8f3] hover:text-[#142218]',
                    )}
                  >
                    <span className="whitespace-nowrap">{opt.label}</span>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#4e7a25]" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
