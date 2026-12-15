import { useLocale } from '@/lib/locale'
import { useStories } from '@/lib/stories'
import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { ContactActions, SiteFooter, SiteHeader } from '@/components/site-shell'
import { business } from '@/lib/business'
import type { CollectionCategory, PhotoStory } from '@/lib/business'

const categories: { value: CollectionCategory; label: string; tamil: string }[] = [
  { value: 'all', label: 'All moments', tamil: 'அனைத்தும்' },
  { value: 'photography', label: 'Photography', tamil: 'புகைப்படங்கள்' },
  { value: 'gifts', label: 'Prints & gifts', tamil: 'பரிசுகள்' },
  { value: 'celebrations', label: 'Celebrations', tamil: 'விழாக்கள்' },
]
const introductions = {
  all: [
    'One photograph.',
    'So many lives.',
    'First it belongs to the couple. Then it sits on their children’s mantelpiece. One day their grandchildren will ask who took it.',
  ],
  photography: [
    'Before the pose,',
    'a shared laugh.',
    'An engagement, a wedding, a room full of bangles. From the first conversation to the last group photograph, we follow the people who make the day yours.',
  ],
  gifts: [
    'A memory',
    'you can hold.',
    'A morning mug for Appa. A frame for Paati’s favourite wall. Start with the photograph that always makes them smile.',
  ],
  celebrations: [
    'In every home,',
    'a festival.',
    'A row of lamps, a child dressed for a festival, the whole street coming together. These are the days Mannargudi celebrates.',
  ],
} as const

function PhotoDetail({
  photo,
  photos,
  onSelect,
  onClose,
}: {
  photo: PhotoStory
  photos: PhotoStory[]
  onSelect: (item: PhotoStory) => void
  onClose: () => void
}) {
  const { t } = useLocale()
  const { displayDate } = useStories()
  const position = photos.indexOf(photo)
  function turn(direction: number) {
    onSelect(photos[(position + direction + photos.length) % photos.length]!)
    dialog.current?.scrollTo({ top: 0, behavior: 'instant' })
  }
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    if (element && !element.open) element.showModal()
    return () => {
      if (element?.open) element.close()
    }
  }, [])
  return (
    <dialog
      ref={dialog}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          turn(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
      aria-labelledby="photo-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="photo-dialog rounded-none border border-gold/30 bg-panel p-0 text-paper shadow-2xl"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/15 bg-panel px-5 py-4">
        <h2 aria-live="polite" id="photo-title" className="font-display text-xl sm:text-2xl">
          {photo.title}
        </h2>
        <button
          autoFocus
          type="button"
          onClick={onClose}
          aria-label={t('Close photograph', 'படத்தை மூடுக')}
          className="flex size-11 shrink-0 items-center justify-center border border-white/25 bg-panel text-paper"
        >
          <X size={20} />
        </button>
      </div>
      <div className="collection-viewer">
        <img key={photo.id} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
        <div className="collection-steps">
          <button type="button" onClick={() => turn(-1)} aria-label={t('Previous photograph', 'முந்தைய படம்')}>
            <ArrowLeft size={19} />
          </button>
          <span>
            {position + 1} &nbsp; / &nbsp; {photos.length}
          </span>
          <button type="button" onClick={() => turn(1)} aria-label={t('Next photograph', 'அடுத்த படம்')}>
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
      <div className="space-y-3 p-5">
        <p className="text-sm leading-7 text-muted">{photo.description}</p>
        <p className="text-[11px] text-muted">
          {displayDate(photo.date)} · {photo.credit}
        </p>
        <a href={photo.originalUrl} target="_blank" rel="noreferrer" className="text-link text-gold">
          {t('View original Instagram post', 'இன்ஸ்டாகிராமில் அசல் பதிவைப் பார்க்க')} <ArrowUpRight size={15} />
        </a>
      </div>
    </dialog>
  )
}

const tamilIntroductions = {
  all: [
    'ஒரு படம்.',
    'பல கதைகள்.',
    'முதலில் அது மணமக்களின் படம். பிறகு அவர்களின் பிள்ளைகள் வீட்டில் இடம் பிடிக்கும். ஒரு நாள் பேரக்குழந்தைகள் கேட்பார்கள், “இந்தப் படத்தை எடுத்தது யார்?”',
  ],
  photography: [
    'படம் எடுக்கும் முன்',
    'ஒரு புன்னகை.',
    'நிச்சயதார்த்தம், திருமணம், வளைகாப்பு. முதல் சந்திப்பிலிருந்து கடைசிக் குடும்பப் படம் வரை உங்கள் மகிழ்ச்சியைப் பதிவு செய்கிறோம்.',
  ],
  gifts: [
    'கைகளில் தவழும்',
    'நினைவுகள்.',
    'அப்பாவுக்கு ஒரு காபிக் கோப்பை. பாட்டிக்குப் பிடித்த சுவரில் ஒரு குடும்பப் படம். அவர்களைச் சிரிக்க வைக்கும் படத்தைத் தேர்ந்தெடுங்கள்.',
  ],
  celebrations: [
    'வீடெங்கும்',
    'கொண்டாட்டம்.',
    'வாசலில் அகல் விளக்குகள், புது உடையில் குழந்தைகள், தெருவெங்கும் உறவுகள். இதுதான் எங்கள் மன்னார்குடி.',
  ],
} as const

export function CollectionPage({ category }: { category: CollectionCategory }) {
  const { t, ta, home, collection } = useLocale()
  const { photoStories, videoStories, displayDate } = useStories()
  const [lead, title, description] = (ta ? tamilIntroductions : introductions)[category]
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoStory | null>(null)
  const visiblePhotos = photoStories.filter((photo) => category === 'all' || photo.category === category)
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-ink text-paper">
        <section className="page-width pb-9 pt-6 lg:pb-16 lg:pt-16">
          <Link to={home} className="inline-flex items-center gap-2 min-h-11 text-[12px] text-muted">
            <ArrowLeft size={14} /> {t('Back to Thangam', 'முகப்புக்குத் திரும்ப')}
          </Link>
          <div key={category} className="collection-intro mt-10 grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
            <div>
              <p className="eyebrow">{t('The Thangam collection', 'தங்கம் படத்தொகுப்பு')}</p>
              <h1 className="mt-4 font-display text-[clamp(3.7rem,7vw,6.5rem)] leading-[1.05] tracking-[-.04em]">
                {lead}
                <br />
                <em className="font-normal text-gold">{title}</em>
              </h1>
            </div>
            <p className="max-w-sm text-sm leading-8 text-muted md:mb-2 md:justify-self-end">{description}</p>
          </div>
        </section>
        <section aria-label={t('Browse the collection', 'படத்தொகுப்பைப் பார்க்க')} className="border-t border-white/15">
          <div className="page-width">
            <nav
              aria-label={t('Collection categories', 'பட வகைகள்')}
              className="gallery-categories flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-white/15 py-5"
            >
              {categories.map((option) => (
                <Link
                  key={option.value}
                  to={collection}
                  search={{ category: option.value }}
                  aria-current={category === option.value ? 'page' : undefined}
                  className={`collection-filter border-b py-2 text-xs transition-colors ${category === option.value ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-paper'}`}
                >
                  {t(option.label, option.tamil)}
                </Link>
              ))}
              <span aria-live="polite" className="ml-auto py-2 text-[12px] text-muted">
                {visiblePhotos.length} {t('stories', 'பதிவுகள்')}
              </span>
            </nav>
            <div className="grid gap-x-7 gap-y-12 py-10 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePhotos.map((photo) => (
                <article key={category + photo.id} className="min-w-0 scroll-reveal">
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    aria-label={`${t('View', 'பார்க்க')} ${photo.title} · ${displayDate(photo.date)}`}
                    className="group block w-full bg-transparent text-left text-paper"
                  >
                    <div className="overflow-hidden border border-white/10">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        className="aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </div>
                    <span className="mt-5 flex items-start justify-between gap-3">
                      <span className="font-display text-[27px] leading-tight">{photo.title}</span>
                      <ArrowUpRight size={20} className="mt-1 shrink-0 text-gold" />
                    </span>
                  </button>
                  <p className="mt-3 text-[13px] leading-6 text-muted">{photo.description}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[12px] text-muted">
                    <time dateTime={photo.date}>{displayDate(photo.date)}</time>
                    <a
                      href={photo.originalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-gold"
                    >
                      {t('Original post', 'அசல் பதிவு')} <ArrowUpRight size={12} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            {visiblePhotos.length === 0 && (
              <p className="py-16 text-center text-muted">
                {t(
                  'No stories in this collection yet. Choose another category to explore.',
                  'இந்தத் தொகுப்பில் பதிவுகள் இல்லை. வேறு வகையைத் தேர்வு செய்யுங்கள்.',
                )}
              </p>
            )}
            <p className="border-t border-white/15 py-5 text-[13px] leading-6 text-muted">
              {t('Photography & studio artwork:', 'படங்களும் வடிவமைப்பும் ·')}{' '}
              {Array.from(new Set(photoStories.map((photo) => photo.credit))).join(' · ')}.{' '}
              {t('Select a photograph to view it in full.', 'முழுமையாகப் பார்க்கப் படத்தைத் தேர்வு செய்யுங்கள்.')}
            </p>
          </div>
        </section>
        <section id="stories" className="mt-6 border-y border-gold/15 bg-panel py-20 text-paper lg:py-24">
          <div className="page-width">
            <div className="grid gap-5 md:grid-cols-2 md:items-end">
              <div>
                <p className="eyebrow text-bronze">
                  {t('From our studio, with love', 'தங்கம் ஸ்டுடியோவிலிருந்து அன்புடன்')}
                </p>
                <h2 className="section-title mt-4">
                  {t('The stories ', 'கதைகள்')}
                  <em>{t('in motion.', ' காணொளிகளாக.')}</em>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-7 text-stone md:justify-self-end">
                {t(
                  'A glimpse into family milestones and thoughtful gifts. Watch each film on our Instagram.',
                  'குடும்ப விழாக்களையும் நினைவுப் பரிசுகளையும் எங்கள் இன்ஸ்டாகிராம் காணொளிகளில் பாருங்கள்.',
                )}
              </p>
            </div>
            <div className="mt-12 grid gap-x-6 gap-y-10 grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-5">
              {videoStories.map((video) => (
                <article key={video.id} className="min-w-0">
                  {video.poster && (
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={
                        ta ? `${video.title} காணொளியை இன்ஸ்டாகிராமில் பார்க்க` : `Watch ${video.title} on Instagram`
                      }
                      className="group block overflow-hidden"
                    >
                      <img
                        src={video.poster.src}
                        alt={video.title}
                        width={video.poster.width}
                        height={video.poster.height}
                        loading="lazy"
                        className="aspect-[9/16] max-h-[470px] w-full object-contain transition-opacity group-hover:opacity-90"
                      />
                    </a>
                  )}
                  <p className="mt-4 text-[11px] uppercase tracking-[1px] text-stone">
                    {t('Instagram film ·', 'இன்ஸ்டாகிராம் காணொளி ·')} {displayDate(video.date)}
                  </p>
                  <h3 className="mt-2 font-display text-2xl leading-tight">{video.title}</h3>
                  <p className="mt-3 text-[13px] leading-6 text-stone">{video.description}</p>
                  <a href={video.url} target="_blank" rel="noreferrer" className="text-link mt-4 text-gold">
                    {t('Watch on Instagram', 'இன்ஸ்டாகிராமில் பார்க்க')} <ArrowUpRight size={13} />
                  </a>
                </article>
              ))}
            </div>
            <p className="mt-10 border-t border-ink/15 pt-5 text-[12px] leading-6 text-stone">
              {t('Films & covers:', 'காணொளிகளும் அட்டைப் படங்களும் ·')}{' '}
              {Array.from(new Set(videoStories.map((video) => video.credit))).join(' · ')}.{' '}
              {t('Videos open on Instagram.', 'காணொளிகள் இன்ஸ்டாகிராமில் திறக்கும்.')}
            </p>
          </div>
        </section>
        <section className="page-width py-20 lg:py-24">
          <p className="eyebrow">{t('Make it yours', 'உங்களுக்காக')}</p>
          <h2 className="section-title mt-4">
            {t('Your next memory', 'அடுத்த நினைவை')}
            <br />
            <em className="text-gold">{t('starts with a hello.', 'உருவாக்கலாம்.')}</em>
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted">
            {t(
              'Ask us about your occasion, a print for your wall or a gift for someone special. Contact the studio for pricing and availability.',
              'விழா, சுவருக்கு ஏற்ற படம் அல்லது அன்பானவருக்குப் பரிசு என எதுவாக இருந்தாலும் பேசலாம். கட்டணம் மற்றும் தேதிக்கு எங்களைத் தொடர்புகொள்ளுங்கள்.',
            )}
          </p>
          <ContactActions />
          <Link to={home} hash="contact" className="text-link mt-6 text-gold">
            {ta ? 'மன்னார்குடியில் எங்களைச் சந்திக்க' : `Visit us in ${business.location}`} <ArrowUpRight size={16} />
          </Link>
        </section>
      </main>
      <SiteFooter />
      {selectedPhoto && visiblePhotos.includes(selectedPhoto) && (
        <PhotoDetail
          photos={visiblePhotos}
          onSelect={setSelectedPhoto}
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </>
  )
}
