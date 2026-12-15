import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '@/components/home-page'
import { siteHead } from '@/lib/site-seo'

export const Route = createFileRoute('/ta')({
  head: () => siteHead('/ta'),
  component: HomePage,
})
