import { cn } from '../../lib/cn';

type Tone = 'dark' | 'light';

/** Symbole du logo fourni : bâtiment, E, accent orange et swoosh vert. */
export function LogoMark({ className, tone = 'dark' }: { className?: string; tone?: Tone }) {
  return (
    <svg viewBox="0 0 72 64" aria-hidden="true" className={cn('shrink-0', className)}>
      <rect
        x="6"
        y="4"
        width="54"
        height="54"
        rx="13"
        fill="#082956"
        stroke={tone === 'dark' ? 'rgb(8 41 86 / 0.2)' : 'rgb(255 255 255 / 0.28)'}
        strokeWidth="1.5"
      />
      <path d="M15 45V25l7-7v27h-7Z" fill="#5dcc25" />
      <path d="M24 45V17l7-7v35h-7Z" fill="#4fbf24" />
      <path d="M33 45V25l7-7v27h-7Z" fill="#73d52d" />
      <path d="M30 17h22v7H30zM30 28h16v7H30zM30 39h22v7H30z" fill="#fff" />
      <rect x="46" y="28" width="7" height="7" fill="#ff9d00" />
      <path
        d="M2 43c12 12 34 10 65-15C43 50 22 57 8 49 3 47 1 44 2 43Z"
        fill="#fff"
      />
      <path
        d="M1 43c13 9 35 6 67-18C44 48 23 55 9 49c-5-2-8-5-8-6Z"
        fill="#68d326"
      />
    </svg>
  );
}

/** Logotype complet, avec le symbole carré sans dépendre d'une image externe. */
export function Logo({ tone = 'dark', className }: { tone?: Tone; className?: string }) {
  const primary = tone === 'dark' ? 'text-navy-900' : 'text-white';
  const secondary = tone === 'dark' ? 'text-leaf-600' : 'text-leaf-400';
  const divider = tone === 'dark' ? 'bg-navy-900/20' : 'bg-white/30';

  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark tone={tone} className="h-10 w-11" />
      <span aria-hidden="true" className={cn('h-10 w-px shrink-0', divider)} />
      <span className="min-w-0 leading-none">
        <span className={cn('block whitespace-nowrap text-[17px] font-black tracking-[-0.04em]', primary)}>
          ECO-COMPANY <span className={secondary}>SARL</span>
        </span>
        <span className={cn('mt-1.5 block whitespace-nowrap text-[8px] font-bold tracking-[0.17em] uppercase', primary)}>
          SARL <span className="text-ember-500">•</span> Engineering &amp; Construction
        </span>
      </span>
    </span>
  );
}
