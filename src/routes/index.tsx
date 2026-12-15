import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '@/components/home-page'
import { siteHead } from '@/lib/site-seo'

export const Route = createFileRoute('/')({
  head: () => siteHead('/'),
  component: HomePage,
})
