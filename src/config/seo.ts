export const CANONICAL_URL = 'https://bastelar.com/g/roofsolarcue/';
export const PARENT_SITE_URL = 'https://bastelar.com/';
export const PRIVACY_POLICY_URL = 'https://bastelar.com/privacy/';
export const SITEMAP_URL = 'https://bastelar.com/g/roofsolarcue/sitemap.xml';
export const OPERATOR_DOMAIN = 'bastelar.com';
export const CONTACT_EMAIL = 'contacto@bastelar.com';

/**
 * Set to true only if analytics or non-strictly-technical cookies/storage
 * are explicitly activated in the future. While false, the conditional
 * privacy banner stays hidden unless runtime tracking is detected.
 */
export const HAS_NON_ESSENTIAL_COOKIES = false;

export function getCanonicalUrl(..._args: unknown[]): string {
  return CANONICAL_URL;
}

export interface RelatedTool {
  slug: string;
  /** Exact canonical URL with https:// and trailing slash (e.g. https://bastelar.com/g/<slug>/). */
  url: string;
  name: string;
  description: string;
}

/**
 * Populate strictly with 3–4 verified, published canonical URLs under bastelar.com
 * (https://bastelar.com/g/<slug>/). Do not invent unverified slugs.
 */
export const RELATED_TOOLS: readonly RelatedTool[] = [];
