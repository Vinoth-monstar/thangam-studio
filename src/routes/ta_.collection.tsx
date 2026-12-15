import { createFileRoute, stripSearchParams } from '@tanstack/react-router'
import { CollectionPage } from '@/components/collection-page'
import { siteHead } from '@/lib/site-seo'
import { validateCollectionSearch, type CollectionCategory } from '@/lib/business'

const defaults = { category: 'all' as CollectionCategory }

export const Route = createFileRoute('/ta_/collection')({
  head: () => siteHead('/ta/collection'),
  validateSearch: validateCollectionSearch,
  search: { middlewares: [stripSearchParams(defaults)] },
  component: Gallery,
})

function Gallery() {
  const { category } = Route.useSearch()
  return <CollectionPage category={category} />
}
