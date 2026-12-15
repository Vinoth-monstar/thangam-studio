import { createFileRoute } from '@tanstack/react-router'
import { serveMedia } from '@/lib/media.server'

export const Route = createFileRoute('/sounds/$asset')({
  server: {
    handlers: {
      GET: ({ request, params }) => serveMedia(request, 'sounds/' + params.asset),
      HEAD: ({ request, params }) => serveMedia(request, 'sounds/' + params.asset),
    },
  },
})
