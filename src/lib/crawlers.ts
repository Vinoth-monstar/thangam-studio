import { business } from './business'
import { tamilAddress, tamilName } from './locale'
import { questions } from './questions'
import { alternates, pages, paths, origin, siteSeo } from './site-seo'
import { pageSeo } from './monstarx/seo'

function listQuestions(lang: 'ta' | 'en') {
  return questions[lang].map(({ q, a }) => `- **${q}** ${a}`).join('\n')
}

export function studioGuide() {
  return `# Thangam Studio & Thangam Flex — Mannargudi, Tamil Nadu, India

> ${business.fullName} is a photography studio and digital colour lab in Mannargudi, established in ${business.since}. Thangam Flex handles large-format printed banners. The studio also makes family albums, prints, frames and personalised photo gifts. This guide covers both the English and Tamil versions of the site.

## Contact and location

- Business names: Thangam Studio, ${business.fullName}, Thangam Flex.
- Address: ${business.address}, Tamil Nadu, India.
- [Map and directions](${business.directions})
- [Call +91 ${business.phone}](${business.phoneHref}) or [message the studio on WhatsApp](${business.whatsapp}).
- [Official Instagram @thangamstudio1971](${business.instagram}): studio work, films and original posts.
- [Contact the studio](${origin}/#contact): confirm prices, open hours, available dates, production time, pickup and any travel or delivery arrangements directly. The website does not confirm a booking.

## Official pages

${paths.map((path) => `- [${pages[path].title}](${origin}${path}): ${pages[path].description}`).join('\n')}

## Photography, printing and gifts

- [Photography](${origin}/#photography): weddings, engagements, couples, Valaikappu (the Tamil pregnancy bangle ceremony), family and studio portraits. Discuss important people, rituals, locations and album preferences with the photographer.
- [Thangam Flex](${origin}/#flex): large-format flex banner printing for celebrations. Send the intended display size, wording, photo, occasion and required date. The stadium sequence illustrates a banner design, not an offer to book a venue or arrange stadium lighting.
- [Photo prints and gifts](${origin}/#gifts): printing, lamination, custom frames, mugs, T-shirts and cushions. Ask the studio to check the photograph before choosing a print size or gift.
- [Studio films](${origin}/collection#stories): films link to the studio’s original posts on Instagram. The collection can be filtered by photography, gifts or celebrations.
- [Studio history](${origin}/#studio): Thangam opened in Mannargudi in ${business.since}. The camera models illustrate changes in photography. The family album, AI portraits and imagined 2027 selfie are storytelling illustrations, separate from the studio portfolio. They do not document individual clients or an equipment inventory.
- [Our approach](${origin}/#our-touch): family conversations, personal attention and candid expressions guide each shoot.

## Frequently asked questions

${listQuestions('en')}

## தங்கம் ஸ்டுடியோ மற்றும் தங்கம் ஃப்ளெக்ஸ்

${tamilName} மன்னார்குடியில் ${business.since} முதல் இயங்கி வருகிறது. முகவரி — ${tamilAddress}, இந்தியா.

- [திருமணம் மற்றும் குடும்பப் புகைப்படங்கள்](${origin}/ta#photography): திருமணம், நிச்சயதார்த்தம், வளைகாப்பு, குடும்பம் மற்றும் ஸ்டுடியோ படப்பிடிப்பு.
- [தங்கம் ஃப்ளெக்ஸ்](${origin}/ta#flex): குடும்ப விழாக்களுக்கும் கொண்டாட்டங்களுக்கும் பெரிய அளவிலான ஃப்ளெக்ஸ் பேனர் அச்சு.
- [அச்சுப் படங்களும் பரிசுகளும்](${origin}/ta#gifts): லேமினேஷன், படச் சட்டங்கள், கோப்பைகள், மெத்தைகள், டி-ஷர்ட்கள்.
- [படத்தொகுப்பு](${origin}/ta/collection): ஸ்டுடியோவின் உண்மையான பதிவுகளும் காணொளிகளும். முகப்பில் வரும் குடும்பக் கதை, AI படங்கள் மற்றும் 2027 காட்சி கற்பனையாக உருவாக்கப்பட்டவை.
- [தொடர்புக்கு](${origin}/ta#contact): கட்டணம், தேதி, வேலை முடியும் நேரம் ஆகியவற்றை உறுதி செய்ய ${business.phone} என்ற எண்ணில் அழைக்கவும் அல்லது [வாட்ஸ்அப்](${business.whatsapp}) மூலம் கேட்கவும்.

## அடிக்கடி கேட்கப்படும் கேள்விகள்

${listQuestions('ta')}

## Optional

- [XML sitemap](${origin}/sitemap.xml): English and Tamil page URLs and their language equivalents.
`
}

export function studioSitemap() {
  const visible = paths.filter(
    (path) => !siteSeo.sitemap.exclude.includes(path) && !pageSeo(path, { ...siteSeo, indexable: true }).noindex,
  )
  const urls = visible.map((path) => {
    const links = alternates(path).filter(({ href }) => visible.some((page) => origin + page === href))
    return `  <url>
    <loc>${origin}${path}</loc>
${links.map(({ hrefLang, href }) => `    <xhtml:link rel="alternate" hreflang="${hrefLang}" href="${href}" />`).join('\n')}
  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>\n`
}
