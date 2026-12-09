import { cn } from '../../lib/cn';

type Tone = 'dark' | 'light';

/**
 * Logotype provisoire ECO-COMPANY : un « E » formé de trois dalles (blanc)
 * portées par un poteau (vert) — l'ossature d'un bâtiment. Accent orange discret en about de poutre.
 */
export function LogoMark({ className, tone = 'dark' }: { className?: string; tone?: Tone }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn('shrink-0', className)}>
      <rect
        width="48"
        height="48"
        rx="10"
        fill={tone === 'dark' ? '#0b1b33' : 'rgb(255 255 255 / 0.08)'}
        stroke={tone === 'dark' ? 'none' : 'rgb(255 255 255 / 0.22)'}
      />
      <rect x="11" y="11" width="26" height="5" fill="#fff" />
      <rect x="11" y="21.5" width="18" height="5" fill="#fff" />
      <rect x="31" y="21.5" width="6" height="5" fill="#e07a1f" />
      <rect x="11" y="32" width="26" height="5" fill="#fff" />
      <rect x="11" y="11" width="6" height="26" fill="#3fb67a" />
    </svg>
  );
}

export function Logo({ tone = 'dark', className }: { tone?: Tone; className?: string }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <LogoMark tone={tone} className="h-10 w-10" />
      <span className="leading-none">
        <span
          className={cn(
            'block text-[17px] font-extrabold tracking-[-0.01em] transition-colors duration-500',
            tone === 'dark' ? 'text-navy-900' : 'text-white',
          )}
        >
          ECO-COMPANY
        </span>
        <span
          className={cn(
            'mt-1.5 block text-[9px] font-semibold tracking-[0.2em] uppercase transition-colors duration-500',
            tone === 'dark' ? 'text-leaf-600' : 'text-leaf-400',
          )}
        >
          SARL · Engineering &amp; Construction
        </span>
      </span>
    </span>
  );
}
