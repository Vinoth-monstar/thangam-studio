import { useLocale } from '@/lib/locale'
import { useStories } from '@/lib/stories'
import { Link } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, Gift, MapPin, MessageCircle, Phone, Play } from 'lucide-react'
import { SiteFooter, SiteHeader, ContactActions } from '@/components/site-shell'
import { StudioAlbum } from '@/components/studio-album'
import { StudioHistory } from '@/components/studio-history'
import { FlexFilm } from '@/components/flex-film'
import { StorySound } from '@/components/story-sound'
import { business } from '@/lib/business'
import { StudioQuestions } from './studio-questions'

export function HomePage() {
  const { t, ta, name, address, collection } = useLocale()
  const { photoStories, videoStories, displayDate } = useStories()
  const featuredPhotos = ['post6_0', 'post7_0', 'post9_0']
    .map((id) => photoStories.find((photo) => photo.id === id))
    .filter((photo) => photo !== undefined)
  const gifts = photoStories.filter((photo) => ['frames', 'mugs', 'shirts'].includes(photo.topic))
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <StorySound>
          <StudioAlbum>
            {(open) => (
              <div className="hero-copy">
                <p className="eyebrow">
                  {ta ? `தங்கம் ஸ்டுடியோ · ${business.since} முதல்` : `Thangam Studio · Since ${business.since}`}
                </p>
                <h1 className="hero-heading">
                  <span>{t('One family.', 'ஒரு குடும்பம்.')}</span>
                  <em>{t('A lifetime', 'ஆயுள் முழுதும்')}</em>
                  <span>{t('of joy.', 'ஆனந்தம்.')}</span>
                </h1>
                <p className="hero-description">
                  {t(
                    'From your wedding day to the day your grandchildren shower you with petals, we’re there for every chapter.',
                    'உங்கள் திருமண நாள் முதல் பேரக்குழந்தைகள் மலர் தூவும் அறுபதாம் கல்யாணம் வரை, ஒவ்வொரு மகிழ்ச்சியிலும் உங்களோடு.',
                  )}
                </p>
                <div className="hero-actions">
                  <button type="button" className="button-gold" onClick={open} aria-controls="album-spread">
                    {t('Open the album', 'ஆல்பத்தைத் திறக்க')} <ArrowRight size={16} />
                  </button>
                  <a href="#flex" className="hero-enquire">
                    {t('See Thangam Flex', 'தங்கம் ஃப்ளெக்ஸ்')} <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            )}
          </StudioAlbum>

          <FlexFilm />
          <StudioHistory />
        </StorySound>

        <div className="portfolio-sections">
          <section id="photography" className="craft-section section-space">
            <div className="page-width">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{t('01 · Thangam Studio, Mannargudi', '01 · தங்கம் ஸ்டுடியோ, மன்னார்குடி')}</p>
                  <h2 className="section-title">
                    {t('The faces behind', 'ஒவ்வொரு முகமும்')}
                    <br />
                    <em>{t('our photographs.', 'ஒரு கதை.')}</em>
                  </h2>
                </div>
                <div>
                  <p className="section-copy">
                    {t(
                      'Every shoot starts with a conversation. Tell us who makes you laugh, which traditions matter and who always slips out of the group photo. We’ll make sure they’re in it.',
                      'உங்களைச் சிரிக்க வைப்பது யார்? உங்கள் வீட்டின் தனி வழக்கம் என்ன? குடும்பப் படம் எடுக்கும்போது நழுவிச் செல்பவர் யார்? சொல்லுங்கள். அவரையும் படத்தில் சேர்ப்பது எங்கள் பொறுப்பு.',
                    )}
                  </p>
                  <Link to={collection} search={{ category: 'photography' }} className="text-link mt-5 text-gold">
                    {t('Explore photography', 'புகைப்படங்களைப் பார்க்க')} <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
              <div className="craft-grid">
                {featuredPhotos.map((photo, index) => (
                  <article key={photo.id} className="craft-story scroll-reveal">
                    <Link to={collection} search={{ category: 'photography' }} className="craft-image-link">
                      <div className="craft-image">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          loading="lazy"
                        />
                      </div>
                      <div className="craft-card-heading">
                        <span className="section-number">0{index + 1}</span>
                        <h3>{photo.title}</h3>
                        <ArrowUpRight size={19} strokeWidth={1.1} />
                      </div>
                    </Link>
                    <p>{photo.description}</p>
                  </article>
                ))}
              </div>
              <div className="craft-footnote">
                <span>
                  {t(
                    'Wedding · Engagement · Valaikappu · Studio portraits',
                    'திருமணம் · நிச்சயதார்த்தம் · வளைகாப்பு · ஸ்டுடியோ படங்கள்',
                  )}
                </span>
                <Link to={collection} search={{ category: 'all' }}>
                  {t('View the complete collection', 'முழுத் தொகுப்பையும் பார்க்க')} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </section>

          <section id="gifts" className="keepsake-section section-space">
            <div className="page-width keepsake-layout">
              <div className="keepsake-copy">
                <p className="eyebrow">
                  {t('02 · Little things. Lasting meaning.', '02 · சிறிய பரிசுகள். நீங்கா நினைவுகள்.')}
                </p>
                <h2 className="section-title">
                  {t('From the album', 'ஆல்பத்திலிருந்து')}
                  <br />
                  {t('to ', '')}
                  <em>{t('your home.', 'உங்கள் வீட்டுக்கு.')}</em>
                </h2>
                <p className="section-copy">
                  {t(
                    'The photo of Appa laughing belongs on his morning mug. The one with all three generations deserves the best spot on the wall.',
                    'அப்பா சிரிக்கும் படம் அவர் தினமும் காபி குடிக்கும் கோப்பையில். மூன்று தலைமுறைகளும் சேர்ந்த படம் உங்கள் வீட்டுச் சுவரில்.',
                  )}
                </p>
                <Link to={collection} search={{ category: 'gifts' }} className="text-link text-gold">
                  {t('Discover prints & gifts', 'அச்சுப் படங்களும் பரிசுகளும்')} <Gift size={15} strokeWidth={1.2} />
                </Link>
                <p className="keepsake-note">
                  {t('Thoughtfully personal.', 'உங்கள் விருப்பப்படி.')}
                  <br />
                  <em>{t('Always Thangam.', 'என்றும் தங்கம்.')}</em>
                </p>
              </div>
              <div className="keepsake-grid">
                {gifts.map((photo, index) => (
                  <Link
                    key={photo.id}
                    to={collection}
                    search={{ category: 'gifts' }}
                    className={`keepsake-item keepsake-item-${index + 1} scroll-reveal`}
                  >
                    <div>
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                      />
                    </div>
                    <span>
                      <span>{photo.title}</span>
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="page-width keepsake-services">
              <span>{t('Photo prints & lamination', 'புகைப்பட அச்சு மற்றும் லேமினேஷன்')}</span>
              <i />
              <span>{t('Custom frames', 'படச் சட்டங்கள்')}</span>
              <i />
              <span>{t('Mugs & cushions', 'கோப்பைகள் மற்றும் மெத்தைகள்')}</span>
              <i />
              <span>{t('Personalised keepsakes', 'நினைவுப் பரிசுகள்')}</span>
            </div>
          </section>

          <section className="films-section section-space">
            <div className="page-width">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{t('03 · A glimpse of our world', '03 · எங்கள் உலகம்')}</p>
                  <h2 className="section-title">
                    {t('Growing up.', 'வளரும் உறவுகள்.')}
                    <br />
                    <em>{t('Growing together.', 'தொடரும் நினைவுகள்.')}</em>
                  </h2>
                </div>
                <Link to={collection} search={{ category: 'all' }} hash="stories" className="text-link text-gold">
                  {t('All studio stories', 'அனைத்துக் கதைகளும்')} <ArrowUpRight size={15} />
                </Link>
              </div>
              <div className="films-grid">
                {videoStories
                  .filter((_, index) => index === 1 || index === 2)
                  .map((video) => (
                    <a
                      key={video.id}
                      href={video.url}
                      target="_blank"
                      rel="noreferrer"
                      className="film-story scroll-reveal"
                    >
                      {video.poster && (
                        <div className="film-poster">
                          <img
                            src={video.poster.src}
                            alt={video.title}
                            width={video.poster.width}
                            height={video.poster.height}
                            loading="lazy"
                          />
                          <span>
                            <Play size={13} fill="currentColor" strokeWidth={0} />
                          </span>
                        </div>
                      )}
                      <div className="film-copy">
                        <p className="film-meta">
                          {t('Instagram film', 'இன்ஸ்டாகிராம் காணொளி')} <span>·</span> {displayDate(video.date)}
                        </p>
                        <h3>{video.title}</h3>
                        <p>{video.description}</p>
                        <span className="film-watch">
                          {t('Watch on Instagram', 'இன்ஸ்டாகிராமில் பார்க்க')} <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </a>
                  ))}
              </div>
            </div>
          </section>

          {business.whatsapp && (
            <a
              href={business.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mobile-enquiry"
              aria-label={t('Enquire with Thangam on WhatsApp', 'வாட்ஸ்அப்பில் தங்கம் ஸ்டுடியோவைத் தொடர்புகொள்ள')}
            >
              <MessageCircle size={17} /> {t('Enquire', 'விசாரிக்க')} <ArrowUpRight size={13} />
            </a>
          )}
        </div>
        <StudioQuestions />
        <section id="contact" className="contact-section section-space">
          <div className="page-width contact-layout">
            <div>
              <p className="eyebrow">{t('04 · A beautiful beginning', '04 · ஓர் அழகான தொடக்கம்')}</p>
              <h2 className="section-title">
                {t('The next chapter', 'அடுத்த அத்தியாயம்')}
                <br />
                <em>{t('starts with hello.', 'பேசித் தொடங்கலாம்.')}</em>
              </h2>
              <p className="section-copy">
                {t(
                  'Tell us who you’re celebrating, when and where. We’ll plan the photographs, the album and the banner around them.',
                  'யாருக்கான விழா, எப்போது, எங்கே என்று சொல்லுங்கள். புகைப்படம், ஆல்பம், பேனர் என அனைத்தையும் சேர்ந்து திட்டமிடலாம்.',
                )}
              </p>
              <ContactActions />
              <p className="contact-note">
                {t(
                  'Contact the studio for pricing and availability.',
                  'கட்டணம் மற்றும் தேதி கிடைப்பதை அறியத் தொடர்புகொள்ளுங்கள்.',
                )}
              </p>
            </div>
            <div className="contact-details">
              <div className="contact-detail">
                <MapPin size={18} strokeWidth={1.1} />
                <div>
                  <h3>{t('Visit our studio', 'எங்கள் முகவரி')}</h3>
                  <address>
                    {name}
                    <br />
                    {address}
                  </address>
                  {business.directions && (
                    <a href={business.directions} target="_blank" rel="noreferrer" className="text-link text-gold">
                      {t('Find your way to us', 'வரைபடத்தில் பார்க்க')} <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
              {business.phoneHref && (
                <div className="contact-detail contact-phone">
                  <Phone size={17} strokeWidth={1.1} />
                  <div>
                    <h3>{t('We’re a conversation away', 'எங்களை அழைக்க')}</h3>
                    <a href={business.phoneHref}>{business.phone}</a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
