import { useLocation } from '@tanstack/react-router'
import { business } from './business'

export const tamilAddress = 'காந்தி சாலை, பந்தலடி அருகில், மன்னார்குடி – 614001, தமிழ்நாடு'
export const tamilName = 'தங்கம் டிஜிட்டல் கலர் லேப் & ஸ்டுடியோ'

export function useLocale() {
  const ta = useLocation({ select: ({ pathname }) => /^\/ta(?:\/|$)/.test(pathname) })
  return {
    ta,
    t: (english: string, tamil: string) => (ta ? tamil : english),
    home: ta ? ('/ta' as const) : ('/' as const),
    collection: ta ? ('/ta/collection' as const) : ('/collection' as const),
    name: ta ? tamilName : business.fullName,
    address: ta ? tamilAddress : business.address,
  }
}
