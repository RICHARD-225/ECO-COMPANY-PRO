import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Tone = 'dark' | 'light';

/** Petit libellé de section : trait vert + capitales espacées. */
export function Eyebrow({
  children,
  tone = 'dark',
  variant = 'line',
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  variant?: 'line' | 'pill';
  className?: string;
}) {
  if (variant === 'pill') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase',
          tone === 'light'
            ? 'border-white/15 bg-white/[0.06] text-leaf-400 backdrop-blur-sm'
            : 'border-leaf-600/20 bg-leaf-50 text-leaf-600',
          className,
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {children}
      </span>
    );
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase',
        tone === 'light' ? 'text-leaf-400' : 'text-leaf-600',
        className,
      )}
    >
      <span className="h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}

/** En-tête de section : libellé + titre H2 (révélé ligne par ligne) + chapô. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = 'dark',
  align = 'left',
  className,
  as: Tag = 'h2',
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  tone?: Tone;
  align?: 'left' | 'center';
  className?: string;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', 'max-w-2xl', className)}>
      {eyebrow && (
        <div data-reveal>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </div>
      )}
      <Tag
        data-split
        className={cn(
          'mt-5 text-[2rem] leading-[1.1] font-semibold sm:text-[2.6rem] lg:text-[3rem]',
          tone === 'light' ? 'text-white' : 'text-navy-900',
        )}
      >
        {title}
      </Tag>
      {lead && (
        <p
          data-reveal
          className={cn(
            'mt-6 text-base leading-relaxed sm:text-[17px]',
            tone === 'light' ? 'text-navy-300' : 'text-body',
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

export function IconBadge({
  icon: Icon,
  tone = 'dark',
  className,
}: {
  icon: LucideIcon;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-500',
        tone === 'light' ? 'bg-leaf-400/12 text-leaf-400 ring-1 ring-leaf-400/25' : 'bg-leaf-50 text-leaf-600 ring-1 ring-leaf-600/15',
        className,
      )}
    >
      <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
    </span>
  );
}
