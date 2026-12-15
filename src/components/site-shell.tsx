import { useLocale } from '@/lib/locale'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { ArrowUpRight, Camera, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { business } from '@/lib/business'

const sectionLinks = [
  { label: 'Thangam Studio', tamil: 'தங்கம் ஸ்டுடியோ', hash: 'photography' },
  { label: 'Thangam Flex', tamil: 'தங்கம் ஃப்ளெக்ஸ்', hash: 'flex' },
  { label: 'Gifts & keepsakes', tamil: 'பரிசுகள்', hash: 'gifts' },
  { label: 'Since 1971', tamil: '1971 முதல்', hash: 'studio' },
]

export function Brand() {
  const { t, home } = useLocale()
  return (
    <Link
      to={home}
      aria-label={t('Thangam Studio and Thangam Flex home', 'தங்கம் ஸ்டுடியோ மற்றும் ஃப்ளெக்ஸ் முகப்பு')}
      className="brand"
    >
      <img
        className="brand-art"
        src="/brand/thangam-studio-flex.svg"
        width="201"
        height="52"
        alt={t('Thangam Studio and Flex', 'தங்கம் ஸ்டுடியோ மற்றும் ஃப்ளெக்ஸ்')}
      />
    </Link>
  )
}

export function SiteHeader() {
  const { t, ta, home, collection } = useLocale()
  const { pathname, searchStr, hash } = useLocation()
  // URL fragments aren't sent to the server. Add the section after hydration.
  const [fragment, setFragment] = useState('')
  useEffect(() => {
    const sync = () => setFragment(window.location.hash)
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [hash, pathname])
  const alternate = ta ? pathname.slice(3) || '/' : pathname === '/' ? '/ta' : '/ta' + pathname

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
  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <Brand />
        <nav aria-label={t('Main navigation', 'முதன்மைப் பட்டி')} className="desktop-navigation">
          {sectionLinks.map((link) => (
            <a key={link.hash} href={`${home}#${link.hash}`} className="nav-link">
              {t(link.label, link.tamil)}
            </a>
          ))}
          <Link
            to={collection}
            search={{ category: 'all' }}
            className="nav-link"
            activeProps={{ className: 'nav-active' }}
          >
            {t('The collection', 'படத்தொகுப்பு')}
          </Link>
        </nav>
        <div className="header-actions">
          <a
            className="language-link"
            href={alternate + searchStr + fragment}
            lang={ta ? 'en' : 'ta'}
            hrefLang={ta ? 'en-IN' : 'ta-IN'}
          >
            {ta ? 'English' : 'தமிழ்'}
          </a>
          <Link to={home} hash="contact" className="header-enquiry">
            {t('Let’s make memories', 'தொடர்புக்கு')} <ArrowUpRight size={15} />
          </Link>
          <button
            ref={menuToggle}
            type="button"
            aria-label={open ? t('Close navigation', 'பட்டியை மூடுக') : t('Open navigation', 'பட்டியைத் திறக்க')}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
            className="mobile-menu-toggle"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        hidden={!open}
        aria-label={t('Mobile navigation', 'கைபேசிப் பட்டி')}
        className="mobile-navigation"
      >
        <div className="page-width mobile-navigation-links" onClick={() => setOpen(false)}>
          {sectionLinks.map((link) => (
            <a key={link.hash} href={`${home}#${link.hash}`}>
              {t(link.label, link.tamil)}
            </a>
          ))}
          <Link to={collection} search={{ category: 'all' }}>
            {t('The collection', 'படத்தொகுப்பு')}
          </Link>
          <Link to={home} hash="contact" className="text-gold">
            {t('Contact & directions', 'முகவரியும் தொடர்பும்')} <ArrowUpRight size={19} />
          </Link>
        </div>
      </nav>
    </header>
  )
}

export function ContactActions({ compact = false }: { compact?: boolean }) {
  const { t } = useLocale()
  return (
    <div className={`contact-actions ${compact ? 'contact-actions-compact' : ''}`}>
      {business.whatsapp && (
        <a href={business.whatsapp} target="_blank" rel="noreferrer" className="button-gold">
          <MessageCircle size={16} /> {t('Enquire on WhatsApp', 'வாட்ஸ்அப்பில் கேட்க')} <ArrowUpRight size={16} />
        </a>
      )}
      {business.phoneHref && (
        <a href={business.phoneHref} className="button-outline">
          <Phone size={15} /> {t('Call the studio', 'அழைக்க')}
        </a>
      )}
      {!business.whatsapp && (
        <a href={business.instagram} target="_blank" rel="noreferrer" className="button-gold">
          {business.actionLabel} <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  )
}

export function SiteFooter() {
  const { t, home, collection, name, address, ta } = useLocale()
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-top">
          <p>
            {t('Made for moments.', 'ஒரு நொடியின் மகிழ்ச்சி.')}
            <br />
            <em>{t('Kept for generations.', 'பல தலைமுறைகளுக்கு.')}</em>
          </p>
          <a href={business.instagram} target="_blank" rel="noreferrer" className="text-link text-gold">
            <Camera size={16} /> {t('Follow our stories', 'எங்களைப் பின்தொடர')} <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          THANGAM<span>.</span>
        </div>
        <div className="footer-information">
          <div>
            <p className="eyebrow">{t('At home in Mannargudi', 'எங்கள் ஊர் மன்னார்குடி')}</p>
            <address>
              {name}
              <br />
              {address}
            </address>
          </div>
          <nav aria-label={t('Footer navigation', 'கீழ்ப் பட்டி')}>
            <a href={home + '#photography'}>{t('Thangam Studio', 'தங்கம் ஸ்டுடியோ')}</a>
            <a href={home + '#flex'}>{t('Thangam Flex', 'தங்கம் ஃப்ளெக்ஸ்')}</a>
            <Link to={collection} search={{ category: 'all' }}>
              {t('The collection', 'படத்தொகுப்பு')}
            </Link>
            <Link to={home} hash="gifts">
              {t('Gifts & keepsakes', 'பரிசுகள்')}
            </Link>
            <Link to={home} hash="contact">
              {t('Visit the studio', 'ஸ்டுடியோ முகவரி')}
            </Link>
          </nav>
          <div className="footer-hello">
            <p className="eyebrow">{t('A conversation away', 'தொடர்புக்கு')}</p>
            {business.phoneHref && (
              <a href={business.phoneHref}>
                {business.phone} <ArrowUpRight size={16} />
              </a>
            )}
            <span>{t('Photography. Flex printing. Personalised gifts.', 'புகைப்படம். ஃப்ளெக்ஸ் அச்சு. பரிசுகள்.')}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {name}</span>
          <span>
            {ta ? `${business.since} முதல் உங்கள் நினைவுகளோடு.` : `Since ${business.since}. Still making memories.`}
          </span>
          <a href="#main-content">{t('Back to the top ↑', 'மேலே செல்ல ↑')}</a>
        </div>
      </div>
    </footer>
  )
}
