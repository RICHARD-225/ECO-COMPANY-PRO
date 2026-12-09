import { Box, Camera, DraftingCompass, HardHat } from 'lucide-react';
import { natureLabel, type MediaNature } from '../../content/media';
import { cn } from '../../lib/cn';

const icons = {
  'photo-chantier': HardHat,
  'photo-equipe': Camera,
  'rendu-3d': Box,
  plan: DraftingCompass,
} satisfies Record<MediaNature, unknown>;

/** Étiquette indiquant la nature d'un visuel (photo, rendu 3D, plan). */
export function MediaLabel({ nature, className }: { nature: MediaNature; className?: string }) {
  const Icon = icons[nature];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full bg-navy-950/70 px-3 py-1 text-[11px] font-semibold tracking-wide text-white ring-1 ring-white/15 backdrop-blur-md',
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5 text-leaf-400" aria-hidden="true" />
      {natureLabel[nature]}
    </span>
  );
}
