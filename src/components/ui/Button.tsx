import { ArrowRight, type LucideIcon } from 'lucide-react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'dark' | 'outline-light' | 'outline-dark' | 'white';
type Size = 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-leaf-600 text-white hover:bg-leaf-700 shadow-[0_10px_30px_-12px_rgb(24_121_78/0.7)]',
  dark: 'bg-navy-900 text-white hover:bg-navy-700',
  white: 'bg-white text-navy-900 hover:bg-mist-100',
  'outline-light': 'border border-white/30 text-white hover:border-white hover:bg-white/10',
  'outline-dark': 'border border-navy-900/20 text-navy-900 hover:border-navy-900 hover:bg-navy-900/[0.04]',
};

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[15px]',
};

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(
    'group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap',
    'transition-[background-color,border-color,color,transform,box-shadow] duration-300 ease-(--ease-expo)',
    'active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    sizes[size],
    className,
  );
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  /** Icône de fin (flèche par défaut). `null` pour aucune. */
  icon?: LucideIcon | null;
  iconStart?: LucideIcon;
  children: ReactNode;
  className?: string;
};

function Inner({ icon = ArrowRight, iconStart: Start, children }: Pick<CommonProps, 'icon' | 'iconStart' | 'children'>) {
  const End = icon;
  return (
    <>
      {Start && <Start className="h-4 w-4" aria-hidden="true" />}
      <span>{children}</span>
      {End && (
        <End
          className="h-4 w-4 transition-transform duration-300 ease-(--ease-expo) group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );
}

/** Lien stylé en bouton : route interne (react-router) ou lien externe / tel: / mailto:. */
export function ButtonLink({
  to,
  variant,
  size,
  icon,
  iconStart,
  children,
  className,
  ...rest
}: CommonProps & { to: string } & Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'children' | 'className'>) {
  const classes = buttonClasses(variant, size, className);
  const inner = (
    <Inner icon={icon} iconStart={iconStart}>
      {children}
    </Inner>
  );
  if (to.startsWith('/')) {
    return (
      <Link to={to} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }
  const external = to.startsWith('http');
  return (
    <a href={to} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {inner}
    </a>
  );
}

export function Button({
  variant,
  size,
  icon,
  iconStart,
  children,
  className,
  ...rest
}: CommonProps & Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'className'>) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      <Inner icon={icon} iconStart={iconStart}>
        {children}
      </Inner>
    </button>
  );
}

/** Lien texte avec flèche animée. */
export function ArrowLink({
  to,
  children,
  tone = 'dark',
  className,
}: {
  to: string;
  children: ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex items-center gap-2 text-sm font-semibold',
        tone === 'dark' ? 'text-leaf-600 hover:text-leaf-700' : 'text-leaf-400 hover:text-white',
        className,
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-(--ease-expo) group-hover:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-300 ease-(--ease-expo) group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}
