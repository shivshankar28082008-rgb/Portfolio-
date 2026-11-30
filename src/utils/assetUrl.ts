/**
 * Resolves a public asset path cleanly across local dev, custom domains,
 * and GitHub Pages project subpaths (e.g. https://user.github.io/repo/).
 */
export function resolvePublicAsset(assetPath: string, baseUrlOverride?: string): string {
  const cleanAsset = assetPath.replace(/^(\.\/|\/)+/, '');

  const rawBase =
    baseUrlOverride !== undefined
      ? baseUrlOverride
      : typeof import.meta !== 'undefined' &&
          typeof import.meta.env !== 'undefined' &&
          typeof import.meta.env.BASE_URL === 'string'
        ? import.meta.env.BASE_URL
        : './';

  if (!rawBase || rawBase === './' || rawBase === '.') {
    return `./${cleanAsset}`;
  }

  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  return `${normalizedBase}${cleanAsset}`;
}
