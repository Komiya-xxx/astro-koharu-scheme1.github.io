const basePath = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');

export function withoutSiteBase(pathname: string): string {
  if (!basePath) return pathname;
  if (pathname === basePath) return '/';
  return pathname.startsWith(`${basePath}/`) ? pathname.slice(basePath.length) : pathname;
}

export function sitePath(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return `${basePath}${withoutSiteBase(path)}`;
}
