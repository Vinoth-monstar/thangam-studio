import { useEffect, useRef, useState } from 'react'
import { createFileRoute, Link, stripSearchParams } from '@tanstack/react-router'
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react'
import { ContactActions, SiteFooter, SiteHeader } from '@/components/site-shell'
import { business, displayDate, photoStories, videoStories } from '@/lib/business'
import type { CollectionCategory, PhotoStory } from '@/lib/business'

const categories: { value: CollectionCategory; label: string }[] = [
  { value: 'all', label: 'All moments' },
  { value: 'photography', label: 'Photography' },
  { value: 'gifts', label: 'Prints & gifts' },
  { value: 'celebrations', label: 'Celebrations' },
]
const defaults = { category: 'all' as CollectionCategory }

export const Route = createFileRoute('/collection')({
  validateSearch: (search: Record<string, unknown>): { category: CollectionCategory } => ({
    category: categories.find(category => category.value === search.category)?.value ?? 'all',
  }),
  search: { middlewares: [stripSearchParams(defaults)] },
  component: CollectionPage,
})

function PhotoDetail({ photo, onClose }: { photo: PhotoStory; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    if (element && !element.open) element.showModal()
    return () => { if (element?.open) element.close() }
  }, [])
  return <dialog ref={dialog} aria-labelledby="photo-title" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }} className="photo-dialog rounded-none border border-gold/30 bg-panel p-0 text-paper shadow-2xl">
    <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/15 bg-panel px-5 py-4"><h2 id="photo-title" className="font-display text-xl sm:text-2xl">{photo.title}</h2><button autoFocus type="button" onClick={onClose} aria-label="Close photograph" className="flex size-11 shrink-0 items-center justify-center border border-white/25 bg-panel text-paper"><X size={20} /></button></div>
    <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} className="aspect-square w-full object-contain" />
    <div className="space-y-3 p-5"><p className="text-sm leading-7 text-muted">{photo.description}</p><p className="text-[11px] text-muted">{displayDate(photo.date)} · {photo.credit}</p><a href={photo.originalUrl} target="_blank" rel="noreferrer" className="text-link text-gold">View original Instagram post <ArrowUpRight size={15} /></a></div>
  </dialog>
}

function CollectionPage() {
  const { category } = Route.useSearch()
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoStory | null>(null)
  const visiblePhotos = photoStories.filter(photo => category === 'all' || photo.category === category)
  return <>
    <SiteHeader />
    <main id="main-content" className="bg-ink text-paper">
      <section className="page-width pb-12 pt-10 lg:pb-16 lg:pt-16">
        <Link to="/" className="inline-flex items-center gap-2 text-[11px] text-muted"><ArrowLeft size={14} /> Back to Thangam</Link>
        <div className="mt-10 grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end"><div><p className="eyebrow">The Thangam collection</p><h1 className="mt-4 font-display text-[clamp(3.7rem,7vw,6.5rem)] leading-[1.05] tracking-[-.04em]">A world of<br /><em className="font-normal text-gold">little forevers.</em></h1></div><p className="max-w-sm text-sm leading-8 text-muted md:mb-2 md:justify-self-end">Celebrations to capture. Memories to frame. Gifts to make personal. Take a closer look at what we do.</p></div>
      </section>
      <section aria-label="Browse the collection" className="border-t border-white/15">
        <div className="page-width">
          <nav aria-label="Collection categories" className="flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-white/15 py-5">{categories.map(option => <Link key={option.value} to="/collection" search={{ category: option.value }} aria-current={category === option.value ? 'page' : undefined} className={`collection-filter border-b py-2 text-xs transition-colors ${category === option.value ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-paper'}`}>{option.label}</Link>)}<span aria-live="polite" className="ml-auto py-2 text-[10px] text-muted">{visiblePhotos.length} stories</span></nav>
          <div className="grid gap-x-7 gap-y-12 py-10 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map(photo => <article key={photo.id} className="min-w-0"><button type="button" onClick={() => setSelectedPhoto(photo)} aria-label={`View ${photo.title}`} className="group block w-full bg-transparent text-left text-paper"><div className="overflow-hidden border border-white/10"><img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]" /></div><span className="mt-5 flex items-start justify-between gap-3"><span className="font-display text-[27px] leading-tight">{photo.title}</span><ArrowUpRight size={20} className="mt-1 shrink-0 text-gold" /></span></button><p className="mt-3 text-[12px] leading-6 text-muted">{photo.description}</p><div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[10px] text-muted"><time dateTime={photo.date}>{displayDate(photo.date)}</time><a href={photo.originalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-gold">Original post <ArrowUpRight size={12} /></a></div></article>)}
          </div>
          {visiblePhotos.length === 0 && <p className="py-16 text-center text-muted">No stories in this collection yet. Choose another category to explore.</p>}
          <p className="border-t border-white/15 py-5 text-[10px] leading-6 text-muted">Photography & studio artwork: {Array.from(new Set(photoStories.map(photo => photo.credit))).join(' · ')}. Select a photograph to view it in full.</p>
        </div>
      </section>
      <section id="stories" className="mt-6 bg-paper py-20 text-ink lg:py-24"><div className="page-width"><div className="grid gap-5 md:grid-cols-2 md:items-end"><div><p className="eyebrow text-bronze">From our studio, with love</p><h2 className="section-title mt-4">The stories <em>in motion.</em></h2></div><p className="max-w-sm text-sm leading-7 text-stone md:justify-self-end">A glimpse into family milestones and thoughtful gifts. Watch each film on our Instagram.</p></div><div className="mt-12 grid gap-x-6 gap-y-10 grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-5">{videoStories.map(video => <article key={video.id} className="min-w-0">{video.poster && <a href={video.url} target="_blank" rel="noreferrer" aria-label={`Watch ${video.title} on Instagram`} className="group block overflow-hidden"><img src={video.poster.src} alt={`Instagram film cover: ${video.title}`} width={video.poster.width} height={video.poster.height} loading="lazy" className="aspect-[9/16] max-h-[470px] w-full object-contain transition-opacity group-hover:opacity-90" /></a>}<p className="mt-4 text-[9px] uppercase tracking-[1px] text-stone">Instagram film · {displayDate(video.date)}</p><h3 className="mt-2 font-display text-2xl leading-tight">{video.title}</h3><p className="mt-3 text-xs leading-6 text-stone">{video.description}</p><a href={video.url} target="_blank" rel="noreferrer" className="text-link mt-4 text-ink">Watch on Instagram <ArrowUpRight size={13} /></a></article>)}</div><p className="mt-10 border-t border-ink/15 pt-5 text-[10px] leading-6 text-stone">Films & covers: {Array.from(new Set(videoStories.map(video => video.credit))).join(' · ')}. Videos open on Instagram.</p></div></section>
      <section className="page-width py-20 lg:py-24"><p className="eyebrow">Make it yours</p><h2 className="section-title mt-4">Your next memory<br /><em className="text-gold">starts with a hello.</em></h2><p className="mt-5 max-w-lg text-sm leading-7 text-muted">Ask us about your occasion, a print for your wall or a gift for someone special. Contact the studio for pricing and availability.</p><ContactActions /><Link to="/" hash="contact" className="text-link mt-6 text-gold">Visit us in {business.location} <ArrowUpRight size={16} /></Link></section>
    </main>
    <SiteFooter />
    {selectedPhoto && <PhotoDetail photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />}
  </>
}
