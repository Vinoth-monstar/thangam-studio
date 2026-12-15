// Imported by the MonstarX release routes only. The packaging script generates
// the allowlist from the tracked files and pins the source to a Git commit.
import { mediaOrigin, mediaTypes } from './release-media'

export async function serveMedia(request: Request, path: string) {
  const type = mediaTypes.get(path)
  if (!type) return new Response('Not found', { status: 404 })

  const headers = new Headers()
  const range = request.headers.get('range')
  if (range && /^bytes=(?:\d+-\d*|-\d+)$/.test(range)) headers.set('Range', range)
  const init = {
    method: request.method,
    headers,
    // The upstream URL changes with every media revision. Keep an edge copy
    // while allowing browsers to revalidate the site's unversioned URLs.
    cf: { cacheEverything: true, cacheTtlByStatus: { '200': 604800, '400-599': 0 } },
  }
  const upstream = await fetch(mediaOrigin + path, init)
  if (!upstream.ok && upstream.status !== 416) {
    return new Response('Media unavailable', { status: 502, headers: { 'Cache-Control': 'no-store' } })
  }
  const result = new Headers({
    'Content-Type': type,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': upstream.ok ? 'public, max-age=3600, must-revalidate' : 'no-store',
  })
  for (const header of ['accept-ranges', 'content-range', 'content-length', 'etag', 'last-modified']) {
    const value = upstream.headers.get(header)
    if (value) result.set(header, value)
  }
  return new Response(upstream.body, { status: upstream.status, headers: result })
}
