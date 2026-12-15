import { createFileRoute } from '@tanstack/react-router'
import { serveMedia } from '@/lib/media.server'

export const Route = createFileRoute('/films/$asset')({
  server: {
    handlers: {
      GET: ({ request, params }) => serveMedia(request, 'films/' + params.asset),
      HEAD: ({ request, params }) => serveMedia(request, 'films/' + params.asset),
    },
  },
})
