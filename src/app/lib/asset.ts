/**
 * Prefixes a file from /public with the site's base path. The base path is empty on a normal host and the repository name on GitHub Pages,
 * where the site lives in a sub-folder. External links (https://...) are returned untouched.
 */
export const asset = (path: string) => (path.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}` : path);
