import { createFileRoute } from '@tanstack/react-router'
import { siteSeo } from '@/lib/site-seo'
import { robotsTxt } from '@/lib/monstarx/seo'

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: () => {
        return new Response(robotsTxt(siteSeo), {
          headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300' },
        })
      },
    },
  },
})
