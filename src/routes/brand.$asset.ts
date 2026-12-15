import { createFileRoute } from '@tanstack/react-router'
import { serveMedia } from '@/lib/media.server'

export const Route = createFileRoute('/brand/$asset')({
  server: {
    handlers: {
      GET: ({ request, params }) => serveMedia(request, 'brand/' + params.asset),
      HEAD: ({ request, params }) => serveMedia(request, 'brand/' + params.asset),
    },
  },
})
