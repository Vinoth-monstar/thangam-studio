import { createFileRoute } from '@tanstack/react-router'
import { serveMedia } from '@/lib/media.server'

export const Route = createFileRoute('/fonts/$asset')({
  server: {
    handlers: {
      GET: ({ request, params }) => serveMedia(request, 'fonts/' + params.asset),
      HEAD: ({ request, params }) => serveMedia(request, 'fonts/' + params.asset),
    },
  },
})
