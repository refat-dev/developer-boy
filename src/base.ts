/**
 * Base-aware URL helper.
 *
 * Locally the site is served from "/", but on GitHub Pages it lives
 * under "/developer-boy/". Every internal link and image must go
 * through url() so both work — a hard-coded "/images/..." or
 * "/services/" would 404 on Pages.
 */
export const BASE: string = import.meta.env.BASE_URL;

/** url("services/") -> "/services/" locally, "/developer-boy/services/" on Pages. */
export function url(path: string): string {
  return BASE + path.replace(/^\//, "");
}
