import { getSiteUrl } from '#shared/utils/site-url.js'

export default defineEventHandler(event => {
  const url = getSiteUrl(useRuntimeConfig(event))
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')

  return `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`
})
