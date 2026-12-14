import { ArrowRight } from 'lucide-react';
import type { ButtonHTMLAttributes, PointerEvent, ReactNode } from 'react';
import { useEffect, useId, useRef, useState } from 'react';

export type GlassMaterial = 'clear' | 'tinted' | 'dark';

interface LiquidGlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  material?: GlassMaterial;
  children: ReactNode;
}

const MATERIAL_CLS: Record<GlassMaterial, string> = {
  clear:
    'border border-white/85 bg-white/60 text-[#1d1d1f] backdrop-blur-2xl backdrop-saturate-[200%] shadow-[0_10px_28px_-10px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(15,23,42,0.06)] hover:bg-white/75',
  tinted:
    'border border-white/30 bg-[#0071e3]/90 text-white backdrop-blur-2xl backdrop-saturate-[180%] shadow-[0_12px_28px_-10px_rgba(0,113,227,0.52),inset_0_1px_0_rgba(255,255,255,0.45)] hover:bg-[#0077ed]',
  dark:
    'border border-white/20 bg-[#111214]/90 text-white backdrop-blur-2xl backdrop-saturate-[180%] shadow-[0_14px_30px_-12px_rgba(17,18,20,0.48),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#1b1d21]',
};

/**
 * Pointer-reactive Liquid Glass pill button: subtle spring swell under the
 * pointer, specular rim highlight, and clear/tinted/dark glass refraction.
 */
export function LiquidGlassButton({
  material = 'clear',
  className = '',
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: LiquidGlassButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      setSpot({
        x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
        y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
        active: true,
      });
    }
    onPointerMove?.(e);
  };

  const handleLeave = (e: PointerEvent<HTMLButtonElement>) => {
    setSpot((prev) => ({ ...prev, active: false }));
    onPointerLeave?.(e);
  };

  const glowColor =
    material === 'clear' ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.28)';

  return (
    <button
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 ${MATERIAL_CLS[material]} ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(120px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 68%)`,
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </button>
  );
}

const ACTION_BG: Record<Exclude<GlassMaterial, 'clear'>, string> = {
  tinted: 'bg-[#0a6cff]',
  dark: 'bg-[#111214]',
};

const ACTION_SHADOW: Record<Exclude<GlassMaterial, 'clear'>, string> = {
  tinted:
    'shadow-[0_14px_30px_-10px_rgba(10,108,255,0.52),inset_0_1px_0_rgba(255,255,255,0.45)]',
  dark:
    'shadow-[0_14px_30px_-12px_rgba(17,18,20,0.48),inset_0_1px_0_rgba(255,255,255,0.28)]',
};

/**
 * Liquid Glass Action Button (inspired by liquidglass.onemorethink.dev):
 * the arrow floats apart as a separate glass droplet and melts into the body
 * across a gooey SVG metaball bridge on hover/press.
 */
export function LiquidGlassActionButton({
  material = 'tinted',
  className = '',
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: Omit<LiquidGlassButtonProps, 'material'> & { material?: 'tinted' | 'dark' }) {
  const filterId = useId().replace(/:/g, '');
  const ref = useRef<HTMLButtonElement>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      setSpot({
        x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
        y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
        active: true,
      });
    }
    onPointerMove?.(e);
  };

  const handleLeave = (e: PointerEvent<HTMLButtonElement>) => {
    setSpot((prev) => ({ ...prev, active: false }));
    onPointerLeave?.(e);
  };

  const bg = ACTION_BG[material];

  return (
    <button
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`group relative isolate inline-flex items-center justify-center rounded-full font-medium text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 ${className}`}
      {...rest}
    >
      {/* Hidden SVG gooey filter for the droplet bridge */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
        <defs>
          <filter id={`goo-${filterId}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Gooey liquid-glass shape layer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ filter: `url(#goo-${filterId})` }}
      >
        <span
          className={`h-full flex-1 rounded-full ${bg} ${ACTION_SHADOW[material]} transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`}
        />
        <span
          className={`ml-2.5 h-[42px] w-[42px] shrink-0 rounded-full ${bg} ${ACTION_SHADOW[material]} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-4 group-active:-translate-x-5`}
        />
      </span>

      {/* Specular lens highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 right-12 rounded-full transition-opacity duration-200"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(110px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.30), transparent 68%)`,
        }}
      />

      {/* Crisp foreground label + arrow inside the droplet */}
      <span className="relative z-10 flex w-full items-center justify-between">
        <span className="flex flex-1 items-center justify-center px-6 py-2.5">{children}</span>
        <span className="ml-2.5 flex h-[42px] w-[42px] shrink-0 items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-4 group-active:-translate-x-5">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

export interface GlassTabOption<T extends string> {
  id: T;
  label: string;
}

interface LiquidGlassTabsProps<T extends string> {
  value: T;
  options: readonly GlassTabOption<T>[];
  onChange: (next: T) => void;
  fullWidth?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * Liquid Glass Tabs (inspired by liquidglass.onemorethink.dev):
 * the selection lens slides smoothly across the frosted track with a subtle
 * glass magnification feel.
 */
export function LiquidGlassTabs<T extends string>({
  value,
  options,
  onChange,
  fullWidth = false,
  className = '',
  ariaLabel,
}: LiquidGlassTabsProps<T>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [lens, setLens] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useEffect(() => {
    const update = () => {
      const btn = btnRefs.current[value];
      if (!btn) return;
      setLens({ left: btn.offsetLeft, width: btn.offsetWidth, ready: true });
    };
    update();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    if (ro && trackRef.current) ro.observe(trackRef.current);
    return () => ro?.disconnect();
  }, [value, options]);

  return (
    <div
      ref={trackRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative isolate ${fullWidth ? 'grid w-full' : 'inline-flex'} items-center rounded-full border border-white/80 bg-black/[0.045] p-1 backdrop-blur-xl shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] ${className}`}
      style={fullWidth ? { gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` } : undefined}
    >
      {/* Traveling Liquid Glass Lens */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1 left-0 rounded-full border border-white/90 bg-white/90 backdrop-blur-2xl backdrop-saturate-[200%] shadow-[0_6px_18px_-6px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,1)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          width: lens.width,
          transform: `translateX(${lens.left}px)`,
          opacity: lens.ready ? 1 : 0,
        }}
      />

      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={(el) => {
              btnRefs.current[opt.id] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`relative z-10 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc] ${
              active
                ? 'scale-[1.02] text-[#1d1d1f]'
                : 'text-[#6e6e73] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
