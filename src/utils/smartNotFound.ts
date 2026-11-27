/**
 * Detects automated vulnerability scanner, admin, dotfile, or wildcard junk paths
 * so malicious/bot probes receive a true noindex 404 page instead of triggering a
 * Google Search Console Soft-404 signal on Homepage.
 */
const SCANNER_JUNK_PATH_RE =
  /^\/(?:admin|api|wp-admin|wp-content|wp-includes|wp-login|xmlrpc|cgi-bin|phpmyadmin|server-status|well-known)(?:\/|$)|\/\*|\.(?:php|env|git|asp|aspx|jsp|sql|bak|zip|tar|gz|log|ini|conf|sh|bat)(?:\/|$)/i;

export function isScannerJunkPath(pathname: string): boolean {
  const clean = (pathname || '/').trim();
  if (!clean || clean === '/') return false;
  if (clean.includes('*')) return true;
  if (SCANNER_JUNK_PATH_RE.test(clean)) return true;
  return clean.split('/').some((seg) => seg.startsWith('.') && seg.length > 1);
}
