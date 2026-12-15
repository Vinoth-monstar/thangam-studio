import { business } from './business'
import { seoConfig, seoHead, type SeoConfig } from './monstarx/seo'
import { questions } from './questions'
import { tamilName } from './locale'

export const origin = new URL(
  import.meta.env.VITE_SITE_URL || seoConfig.siteUrl || 'https://thangam-studio.monstarx.app',
).origin
export const pages = {
  '/': {
    title: 'Thangam Studio & Flex | Wedding Photography in Mannargudi',
    description:
      'Mannargudi’s Thangam Studio since 1971. Explore wedding, Valaikappu and family photography, custom photo gifts and Thangam Flex banner printing.',
  },
  '/ta': {
    title: 'தங்கம் ஸ்டுடியோ & ஃப்ளெக்ஸ் | மன்னார்குடி',
    description:
      '1971 முதல் மன்னார்குடியில் தங்கம் ஸ்டுடியோ. திருமணம், வளைகாப்பு, குடும்பப் புகைப்படங்கள், நினைவுப் பரிசுகள் மற்றும் ஃப்ளெக்ஸ் பேனர் அச்சு.',
  },
  '/collection': {
    title: 'Wedding Photos & Custom Gifts | Thangam Studio, Mannargudi',
    description:
      'Browse Thangam Studio’s wedding, engagement and Valaikappu photography, family films, framed prints and personalised photo gifts in Mannargudi.',
  },
  '/ta/collection': {
    title: 'புகைப்படத் தொகுப்பும் பரிசுகளும் | தங்கம் ஸ்டுடியோ, மன்னார்குடி',
    description:
      'மன்னார்குடி தங்கம் ஸ்டுடியோவின் திருமணம், நிச்சயதார்த்தம், வளைகாப்புப் படங்கள், குடும்பக் காணொளிகள், படச் சட்டங்கள் மற்றும் பரிசுகளைப் பாருங்கள்.',
  },
}

export type PagePath = keyof typeof pages
export const paths = Object.keys(pages) as PagePath[]
const studio = 'Thangam Studio & Flex'
// Both pairs render the same public components. The host's route scanner
// classified the new Tamil aliases as private even though neither has a guard.
// Mirror the English route classification, keeping explicit page exclusions.
const localizedRoutes: Record<string, string> = { '/ta': '/', '/ta/collection': '/collection' }
const privatePaths = new Set(seoConfig.privatePaths)
for (const [translated, original] of Object.entries(localizedRoutes)) {
  if (privatePaths.has(original)) privatePaths.add(translated)
  else privatePaths.delete(translated)
}
export const siteSeo: SeoConfig = {
  ...seoConfig,
  privatePaths: [...privatePaths],
  siteUrl: origin,
  siteName: studio,
  themeColor: '#080808',
  // An unconfigured MonstarX project ships with an empty domain and a preview-only default.
  // Once a domain is configured in the editor, respect its explicit publishing switch.
  indexable:
    import.meta.env.PROD && (!seoConfig.siteUrl || seoConfig.indexable) && seoConfig.robots.mode !== 'block',
  robots: { ...seoConfig.robots, disallow: [...new Set([...seoConfig.robots.disallow, '/api/'])] },
  organization: { ...seoConfig.organization, name: business.fullName },
  paths,
  pages: paths.map((path) => ({
    ...seoConfig.pages.find((entry) => entry.path === path),
    path,
    ...pages[path],
    image: path.startsWith('/ta') ? '/brand/social-ta.jpg' : '/brand/social-en.jpg',
  })),
}

export function alternates(path: PagePath) {
  const gallery = path.endsWith('/collection')
  const english = origin + (gallery ? '/collection' : '/')
  return [
    { hrefLang: 'en-IN', href: english },
    { hrefLang: 'ta-IN', href: origin + (gallery ? '/ta/collection' : '/ta') },
    { hrefLang: 'x-default', href: english },
  ]
}

export function siteHead(path: PagePath) {
  const ta = path.startsWith('/ta')
  const gallery = path.endsWith('/collection')
  const lang = ta ? 'ta-IN' : 'en-IN'
  const imageAlt = ta
    ? 'மணமக்களின் புன்னகை — தங்கம் ஸ்டுடியோ மற்றும் ஃப்ளெக்ஸ், மன்னார்குடி'
    : 'A laughing wedding couple in the Thangam Studio & Flex family album, Mannargudi'
  const { meta, links } = seoHead(
    { matches: [{ pathname: path }] },
    {
      ...siteSeo,
      locale: lang,
      imageAlt,
      siteName: ta ? 'தங்கம் ஸ்டுடியோ & ஃப்ளெக்ஸ்' : studio,
    },
  )
  for (const tag of meta) if (tag.property === 'og:type') tag.content = 'website'
  meta.push(
    { property: 'og:locale:alternate', content: ta ? 'en_IN' : 'ta_IN' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:type', content: 'image/jpeg' },
    { name: 'twitter:image:alt', content: imageAlt },
  )
  links.push(...alternates(path).map((link) => ({ rel: 'alternate', ...link })))
  if (!gallery) links.push({ rel: 'preload', href: '/story/family1.webp', as: 'image', type: 'image/webp' })
  const home = origin + (ta ? '/ta' : '/')
  const url = origin + path
  const entity = { '@id': origin + '/#studio-business' }
  const website = { '@id': origin + '/#website' }
  const { title, description } = pages[path]
  const services = ta
    ? [
        'திருமணம் மற்றும் நிச்சயதார்த்தம்',
        'வளைகாப்பு மற்றும் குடும்பப் புகைப்படம்',
        'புகைப்பட அச்சு மற்றும் சட்டங்கள்',
        'புகைப்படப் பரிசுகள்',
        'ஃப்ளெக்ஸ் பேனர் அச்சு',
      ]
    : [
        'Wedding and engagement photography',
        'Valaikappu, family and studio portraits',
        'Photo printing, lamination and framing',
        'Personalised photo gifts',
        'Flex banner printing',
      ]
  const graph = [
    {
      '@type': 'LocalBusiness',
      ...entity,
      name: business.fullName,
      alternateName: ['Thangam Studio', 'Thangam Flex', tamilName, 'தங்கம் ஃப்ளெக்ஸ்'],
      url: origin + '/',
      foundingDate: business.since,
      telephone: business.phoneHref.replace('tel:', ''),
      logo: origin + '/brand/thangam-monogram.png',
      image: origin + '/photos/post6_0.jpg',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Gandhi Road, Near Panthaladi',
        addressLocality: business.location,
        postalCode: '614001',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
      },
      hasMap: business.directions,
      sameAs: [business.instagram],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: ta ? 'சேவைகள்' : 'Studio and Flex services',
        itemListElement: services.map((name) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name, provider: entity },
        })),
      },
    },
    {
      '@type': 'WebSite',
      ...website,
      name: studio,
      url: origin + '/',
      publisher: entity,
      inLanguage: ['en-IN', 'ta-IN'],
    },
    {
      '@type': gallery ? 'CollectionPage' : 'WebPage',
      '@id': url + '#page',
      name: title,
      description,
      url,
      inLanguage: lang,
      about: entity,
      isPartOf: website,
      ...(gallery ? { breadcrumb: { '@id': url + '#breadcrumbs' } } : {}),
    },
    gallery
      ? {
          '@type': 'BreadcrumbList',
          '@id': url + '#breadcrumbs',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: ta ? 'முகப்பு' : 'Home', item: home },
            { '@type': 'ListItem', position: 2, name: ta ? 'படத்தொகுப்பு' : 'Collection', item: url },
          ],
        }
      : {
          '@type': 'FAQPage',
          '@id': url + '#questions',
          isPartOf: { '@id': url + '#page' },
          inLanguage: lang,
          mainEntity: questions[ta ? 'ta' : 'en'].map(({ q, a }) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        },
  ]
  const data = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  return { meta, links, scripts: [{ type: 'application/ld+json', children: data }] }
}
