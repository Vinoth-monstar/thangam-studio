import reference from './business-reference.json'
import selection from '../business-selection.json'

type Topic = 'wedding' | 'maternity' | 'couples' | 'studio' | 'mugs' | 'frames' | 'shirts' | 'celebrations'
export type CollectionCategory = 'all' | 'photography' | 'gifts' | 'celebrations'

export function validateCollectionSearch({ category }: Record<string, unknown>): { category: CollectionCategory } {
  return { category: category === 'photography' || category === 'gifts' || category === 'celebrations' ? category : 'all' }
}

function editorial(text: string): { title: string; description: string; topic: Topic; category: Exclude<CollectionCategory, 'all'> } {
  if (/Valaikappu Photography/i.test(text)) return { title: 'Valaikappu Photography', description: 'The blessings, the traditions, the joy of a new beginning. Remember every detail of this beautiful chapter.', topic: 'maternity', category: 'photography' }
  if (/நிச்சயதார்த்தம்/.test(text)) return { title: 'Engagement & Couple Photography', description: 'A new chapter together. Photographs to hold on to the joy of your engagement and your story as a couple.', topic: 'couples', category: 'photography' }
  if (/Wedding Photography/i.test(text)) return { title: 'Wedding Photography', description: 'From the quiet glances to the big celebrations, let us help you remember how it all felt.', topic: 'wedding', category: 'photography' }
  if (/Custom Couple Mugs/i.test(text)) return { title: 'Custom Couple Mugs', description: 'A favourite photograph. An everyday reminder. Make a personal gift for a wedding, anniversary or someone you love.', topic: 'mugs', category: 'gifts' }
  if (/Customised Frame Designs/i.test(text)) return { title: 'Customised Photo Frames', description: 'Family, wedding, baby and graduation photographs, framed to keep your favourite memories close.', topic: 'frames', category: 'gifts' }
  if (/Photo Print on T-Shirts/i.test(text)) return { title: 'Customised Photo T-Shirts', description: 'Make your memories wearable with personalised photo printing for family, friends and special occasions.', topic: 'shirts', category: 'gifts' }
  if (/Under One Roof/i.test(text)) return { title: 'Photography & Photo Gifts', description: 'Photography, photo prints, frames and personalised gifts. Capture it, keep it, share it.', topic: 'studio', category: 'gifts' }
  if (/Children.s Day/i.test(text)) return { title: 'Celebrating Childhood', description: 'A little joy from the studio for Children’s Day.', topic: 'celebrations', category: 'celebrations' }
  if (/Diwali/i.test(text)) return { title: 'The Festival of Lights', description: 'Diwali wishes from our studio to your family.', topic: 'celebrations', category: 'celebrations' }
  return { title: 'Karthigai Deepam Wishes', description: 'Celebrating light, love and beautiful memories together.', topic: 'celebrations', category: 'celebrations' }
}

const photos = reference.photos.filter(photo => selection.photoIds.includes(photo.id))
const sourceUrl = (sourceId: string) => reference.sources.find(source => source.id === sourceId)?.url ?? reference.action.value
const contactText = reference.content.find(post => /Gandhi Road/.test(post.text) && /63834/.test(post.text))?.text ?? ''
const phone = reference.phone.value || contactText.match(/(?:📞\s*(?:Book Now:\s*)?)([\d ]{10,})/)?.[1]?.trim() || ''
const phoneDigits = phone.replace(/\D/g, '')
const address = reference.address.value || contactText.match(/Gandhi Road,[\s\S]*?Mannargudi(?:\s*[–-]\s*\d{6})?/)?.[0]?.replace(/\s+/g, ' ').replace(/,\s*,/g, ',') || ''
const heritageText = reference.content.find(post => /Since 1971/i.test(post.text))?.text ?? ''
const year = heritageText.match(/Since (\d{4})/i)?.[1] ?? ''
const localName = address.match(/Mannargudi/)?.[0] ?? reference.locationLabel
const internationalPhone = phoneDigits.length === 10 && /Mannargudi/.test(address) ? `91${phoneDigits}` : phoneDigits

export const business = {
  name: reference.name.value,
  instagram: reference.action.value,
  actionLabel: reference.actionLabel,
  phone,
  phoneHref: phoneDigits ? `tel:+${internationalPhone}` : '',
  whatsapp: internationalPhone ? `https://wa.me/${internationalPhone}` : '',
  address,
  directions: address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${reference.name.value}, ${address}`)}` : '',
  location: localName,
  since: year,
  fullName: contactText.match(/Thangam Digital Color Lab & Studio/)?.[0] ?? reference.name.value,
}

export const photoStories = photos.filter(photo => photo.role !== 'video-poster').map(photo => {
  const post = reference.content.find(entry => entry.photoIds.includes(photo.id))
  const text = post?.text ?? photo.alt
  return { ...photo, ...editorial(text), date: post?.publishedAt ?? '', originalUrl: sourceUrl(photo.sourceId) }
})
export type PhotoStory = (typeof photoStories)[number]
export const heroPhoto = photoStories.find(photo => photo.topic === 'wedding') ?? photoStories[0]
export const photographyStories = photoStories.filter(photo => photo.category === 'photography' && photo.id !== heroPhoto?.id)
export const giftStories = photoStories.filter(photo => photo.category === 'gifts')
export const celebrationStories = photoStories.filter(photo => photo.category === 'celebrations')

export const videoStories = reference.videos.filter(video => selection.videoIds.includes(video.id)).map(video => {
  const post = reference.content.find(entry => entry.videoIds.includes(video.id))
  let title = 'Personalised gifts at Thangam'
  let description = 'Photo frames, personalised mugs and cushions. Discover gifting ideas from our studio.'
  if (/Keychains & Puzzles/i.test(video.description)) {
    title = 'Little gifts. Lasting memories.'
    description = 'Keychains, puzzles, magic mugs, photo mugs, T-shirts, cushions, wooden plaques, personalised wall clocks and photo lamination.'
  } else if (/first joyful cry/i.test(video.description)) {
    title = 'A lifetime of family moments'
    description = 'From early milestones to graduation, a story of family memories.'
  } else if (/காலங்கள் மாறினாலும்/.test(video.description)) {
    title = 'Through the generations'
    description = 'காலங்கள் மாறினாலும்… நினைவுகள் என்றும் மாறாது. Family memories with Thangam since 1971.'
  } else if (/கிருஷ்ண ஜெயந்தி/.test(video.description)) {
    title = 'Little Krishna, beautiful memories'
    description = 'A look back at our Krishna Jayanthi children’s photography story.'
  }
  return { id: video.id, title, description, url: sourceUrl(video.sourceId), poster: photos.find(photo => photo.id === video.posterPhotoId), date: post?.publishedAt ?? '', credit: video.credit }
})

export function displayDate(value: string) {
  if (!value) return ''
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(value))
}
