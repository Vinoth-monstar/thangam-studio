import { createFileRoute } from '@tanstack/react-router'
import { serveMedia } from '@/lib/media.server'

export const Route = createFileRoute('/story/$asset')({
  server: {
    handlers: {
      GET: ({ request, params }) => serveMedia(request, 'story/' + params.asset),
      HEAD: ({ request, params }) => serveMedia(request, 'story/' + params.asset),
    },
  },
})
