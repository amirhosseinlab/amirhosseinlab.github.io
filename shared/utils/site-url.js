export function getSiteUrl(config) {
  const url = new URL(config.public.siteUrl)

  if (!['https:', 'http:'].includes(url.protocol) || url.search || url.hash || url.username || url.password) {
    throw new Error('NUXT_PUBLIC_SITE_URL must be an absolute HTTP(S) URL without credentials, query, or fragment.')
  }

  if (!url.pathname.endsWith('/')) url.pathname += '/'
  if (url.pathname !== config.app.baseURL) {
    throw new Error('NUXT_PUBLIC_SITE_URL pathname must match NUXT_APP_BASE_URL (default: /).')
  }

  return url.href
}
