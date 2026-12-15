import { createFileRoute } from '@tanstack/react-router'
import { siteSeo } from '@/lib/site-seo'
import { studioGuide } from '@/lib/crawlers'

export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: () => {
        if (!siteSeo.llms.enabled) return new Response('Not found', { status: 404 })
        return new Response(studioGuide(), {
          headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300' },
        })
      },
    },
  },
})
