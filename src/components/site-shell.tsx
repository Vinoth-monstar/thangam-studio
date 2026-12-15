import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Aperture, ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { business } from '@/lib/business'

const sectionLinks = [
  { label: 'Photography', hash: 'photography' },
  { label: 'Prints & gifts', hash: 'gifts' },
  { label: 'Our studio', hash: 'studio' },
]

export function Brand({ footer = false }: { footer?: boolean }) {
  return <Link to="/" aria-label={`${business.name} home`} className={`brand flex w-fit items-center gap-3 ${footer ? 'text-paper' : 'text-paper'}`}>
    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold"><Aperture size={26} strokeWidth={1.2} /></span>
    <span><span className="block font-display text-[29px] leading-none tracking-[-1.5px]">thangam<span className="text-gold">.</span></span><span className="mt-1.5 block text-[8px] font-semibold uppercase tracking-[3px]">Studio {business.since && `· Since ${business.since}`}</span></span>
  </Link>
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuToggle.current?.focus()
    }
    document.addEventListener('keydown', closeWithEscape)
    return () => document.removeEventListener('keydown', closeWithEscape)
  }, [open])
  return <header className="site-header relative z-30 border-b border-white/10 bg-ink">
    <div className="page-width flex h-[96px] items-center justify-between gap-4">
      <Brand />
      <nav aria-label="Main navigation" className="hidden items-center gap-9 lg:flex">
        {sectionLinks.map(link => <Link key={link.hash} to="/" hash={link.hash} className="nav-link">{link.label}</Link>)}
        <Link to="/collection" search={{ category: 'all' }} className="nav-link" activeProps={{ className: 'text-gold' }}>The collection</Link>
      </nav>
      <div className="flex items-center gap-4">
        <Link to="/" hash="contact" className="hidden items-center gap-3 border-b border-gold pb-1.5 text-[12px] font-medium text-gold sm:flex">Let’s make memories <ArrowUpRight size={16} /></Link>
        <button ref={menuToggle} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="flex size-11 items-center justify-center rounded-full border border-white/25 bg-ink text-paper lg:hidden">{open ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </div>
    <nav id="mobile-navigation" hidden={!open} aria-label="Mobile navigation" className="absolute inset-x-0 top-full border-b border-gold/30 bg-ink px-6 py-6 shadow-2xl lg:hidden">
      <div className="flex flex-col gap-6" onClick={() => setOpen(false)}>
        {sectionLinks.map(link => <Link key={link.hash} to="/" hash={link.hash} className="text-lg text-paper">{link.label}</Link>)}
        <Link to="/collection" search={{ category: 'all' }} className="text-lg text-paper">The collection</Link>
        <Link to="/" hash="contact" className="text-lg text-gold">Contact & directions</Link>
      </div>
    </nav>
  </header>
}

export function ContactActions({ compact = false }: { compact?: boolean }) {
  return <div className={`flex flex-wrap items-center gap-3 ${compact ? '' : 'mt-8'}`}>
    {business.whatsapp && <a href={business.whatsapp} target="_blank" rel="noreferrer" className="button-gold"><MessageCircle size={17} /> Let’s talk on WhatsApp <ArrowUpRight size={17} /></a>}
    {business.phoneHref && <a href={business.phoneHref} className="button-outline"><Phone size={16} /> Call the studio</a>}
    {!business.whatsapp && <a href={business.instagram} target="_blank" rel="noreferrer" className="button-gold">{business.actionLabel} <ArrowUpRight size={17} /></a>}
  </div>
}

export function SiteFooter() {
  return <footer className="border-t border-white/10 bg-ink text-paper">
    <div className="page-width grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div><Brand footer /><p className="mt-5 max-w-64 text-sm leading-7 text-muted">Photography, prints and little things that mean everything.</p></div>
      <div><p className="eyebrow mb-5">Find your way</p><nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm text-paper/80"><Link to="/" hash="photography">Photography</Link><Link to="/collection" search={{ category: 'all' }}>The collection</Link><Link to="/" hash="gifts">Prints & gifts</Link><Link to="/" hash="contact">Visit the studio</Link></nav></div>
      <div><p className="eyebrow mb-5">Stay in the frame</p><a href={business.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-paper">Follow us on Instagram <ArrowUpRight size={16} className="text-gold" /></a><p className="mt-4 text-sm leading-6 text-muted">{business.location}{business.since && ` · Making memories since ${business.since}`}</p></div>
    </div>
    <div className="page-width flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-[11px] leading-5 text-muted sm:flex-row"><span>© {business.fullName}. All rights reserved.</span><span>Made for moments. Kept for generations.</span></div>
  </footer>
}
