import { getMedia, type MediaId } from '../../content/media';
import { cn } from '../../lib/cn';

type Props = {
  id: MediaId;
  /** Attribut sizes : largeur d'affichage attendue, pour que le navigateur choisisse la bonne variante. */
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Remplace le texte alternatif par défaut (ou "" pour une image décorative). */
  alt?: string;
};

/** <picture> AVIF + WebP, dimensions intrinsèques (pas de décalage de mise en page) et aperçu flou. */
export function ResponsiveImage({ id, sizes, className, imgClassName, priority, alt }: Props) {
  const media = getMedia(id);
  const largest = media.variants.webp[media.variants.webp.length - 1]!;
  const srcSet = (list: { w: number; src: string }[]) => list.map((v) => `${v.src} ${v.w}w`).join(', ');

  return (
    <picture className={cn('block h-full w-full', className)}>
      <source type="image/avif" srcSet={srcSet(media.variants.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(media.variants.webp)} sizes={sizes} />
      <img
        src={largest.src}
        width={media.width}
        height={media.height}
        alt={alt ?? media.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className={cn('h-full w-full object-cover', imgClassName)}
        style={{ backgroundImage: `url(${media.placeholder})`, backgroundSize: 'cover' }}
      />
    </picture>
  );
}
