import { createFileRoute } from '@tanstack/react-router'
import { siteSeo } from '@/lib/site-seo'
import { studioSitemap } from '@/lib/crawlers'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        if (!siteSeo.sitemap.enabled) return new Response('Not found', { status: 404 })
        return new Response(studioSitemap(), {
          headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=300' },
        })
      },
    },
  },
})
