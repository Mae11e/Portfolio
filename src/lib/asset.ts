/**
 * Build a URL for a file in /public that works with any `base` setting.
 * BASE_URL is "/Portfolio" (no trailing slash) with `base: '/Portfolio'`,
 * so naive concatenation produced "/Portfoliologo_bidle.png".
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}
