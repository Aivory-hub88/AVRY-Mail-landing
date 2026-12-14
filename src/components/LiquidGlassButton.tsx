import type { ComponentProps, ReactNode } from 'react';
import { GlassActionButton, GlassButton, GlassTabs } from '@/components/liquid-glass';

export type GlassMaterial = 'clear' | 'tinted' | 'dark';

type RealGlassButtonProps = ComponentProps<typeof GlassButton>;

interface LiquidGlassButtonProps extends Omit<RealGlassButtonProps, 'material' | 'className'> {
  material?: GlassMaterial;
  className?: string;
  children: ReactNode;
}

/**
 * WebGL2 Liquid Glass button backed by bilalgursen/liquid-glass (`GlassButton`).
 */
export function LiquidGlassButton({
  material = 'clear',
  className = '',
  children,
  ...rest
}: LiquidGlassButtonProps) {
  const realMaterial = material === 'clear' ? 'clear' : 'tinted';
  const toneClass =
    material === 'dark'
      ? 'bg-[#111214] text-white'
      : material === 'tinted'
        ? 'bg-[#0071e3] text-white'
        : '';

  return (
    <GlassButton
      material={realMaterial}
      className={`${toneClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </GlassButton>
  );
}

/**
 * WebGL2 Liquid Glass action button backed by bilalgursen/liquid-glass (`GlassActionButton`),
 * with the detached circular arrow droplet that melts into the pill on press.
 */
export function LiquidGlassActionButton({
  material = 'tinted',
  className = '',
  children,
  onClick,
  ...rest
}: Omit<LiquidGlassButtonProps, 'material' | 'onClick'> & {
  material?: 'tinted' | 'dark';
  onClick?: () => void;
}) {
  const toneClass =
    material === 'dark' ? 'bg-[#111214] text-white' : 'bg-[#0071e3] text-white';

  return (
    <GlassActionButton
      material="tinted"
      resetAfter={1200}
      onAction={() => onClick?.()}
      className={`${toneClass} ${className}`.trim()}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </GlassActionButton>
  );
}

export interface GlassTabItem<T extends string = string> {
  id: T;
  label: string;
}

type LiquidGlassTabsProps<T extends string> =
  | {
      items: readonly GlassTabItem<T>[];
      activeId: T;
      onChange: (id: T) => void;
      options?: never;
      value?: never;
      fullWidth?: boolean;
      className?: string;
      ariaLabel?: string;
    }
  | {
      options: readonly GlassTabItem<T>[];
      value: T;
      onChange: (id: T) => void;
      items?: never;
      activeId?: never;
      fullWidth?: boolean;
      className?: string;
      ariaLabel?: string;
    };

/**
 * WebGL2 Liquid Glass segmented control backed by bilalgursen/liquid-glass (`GlassTabs`).
 */
export function LiquidGlassTabs<T extends string>({
  items,
  options,
  activeId,
  value,
  onChange,
  fullWidth,
  className = '',
  ariaLabel = 'Tabs',
}: LiquidGlassTabsProps<T>) {
  const list = items ?? options ?? [];
  const current = (activeId ?? value ?? null) as T | null;
  return (
    <GlassTabs<T>
      aria-label={ariaLabel}
      value={current}
      onValueChange={onChange}
      options={list.map((item) => ({ value: item.id, label: item.label }))}
      className={`${fullWidth ? 'w-full' : ''} ${className}`.trim()}
    />
  );
}
