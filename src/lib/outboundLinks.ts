import { isOwnProduct } from '@/components/OwnProductBadge';

/**
 * Política de enlaces salientes del directorio y las fichas.
 * - INWOUT (producto del editor): enlace normal.
 * - Botón comercial hacia un tercero: nofollow.
 * - Ubicación pagada, afiliación o anuncio: sponsored + nofollow, con aviso visible.
 * - Fuente que acredita una afirmación: enlace normal.
 */

/** Slugs con acuerdo de pago vigente. Vacío: hoy no hay ninguna ubicación pagada. */
export const SPONSORED_SLUGS: string[] = [];

export type OutboundKind = 'commercial' | 'source';

const BASE = 'noopener noreferrer';

export function isSponsored(slug?: string | null, sponsored: string[] = SPONSORED_SLUGS) {
  return !!slug && !isOwnProduct(slug) && sponsored.includes(slug);
}

export function outboundRel(
  slug?: string | null,
  kind: OutboundKind = 'commercial',
  sponsored: string[] = SPONSORED_SLUGS,
) {
  if (isSponsored(slug, sponsored)) return `sponsored nofollow ${BASE}`;
  if (kind === 'source' || isOwnProduct(slug)) return BASE;
  return `nofollow ${BASE}`;
}
