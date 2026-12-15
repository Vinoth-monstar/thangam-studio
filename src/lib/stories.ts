import { photoStories, videoStories, displayDate } from './business'
import { useLocale } from './locale'

// The keys are stable studio post IDs. Reordering the gallery keeps each translation with its photo.
const photos: Record<string, [title: string, description: string, englishAlt: string, tamilAlt: string]> = {
  post6_0: [
    'திருமணம்',
    'சின்னச் சின்ன பார்வைகள் முதல் மாலை மாற்றும் தருணம் வரை, உங்கள் திருமண நாளை மீண்டும் உணருங்கள்.',
    'Wedding portrait from Thangam Studio in Mannargudi',
    'தங்கம் ஸ்டுடியோவின் மணமக்கள் படம்',
  ],
  post7_0: [
    'வளைகாப்பு',
    'வளையல் ஓசை, பெரியவர்களின் ஆசி, புது வரவை எதிர்பார்க்கும் மகிழ்ச்சி. ஒவ்வொன்றையும் படமாக்குகிறோம்.',
    'Valaikappu maternity photography by Thangam Studio',
    'வளைகாப்பு விழாவில் தாயாகப் போகும் பெண்',
  ],
  post8_0: [
    'கார்த்திகை தீபம்',
    'அகல் விளக்குகளின் ஒளியில் அன்பும் மகிழ்ச்சியும் நிறையட்டும்.',
    'Thangam Studio’s Karthigai Deepam greeting',
    'கார்த்திகை தீபத் திருநாள் வாழ்த்து',
  ],
  post9_0: [
    'நிச்சயதார்த்தம்',
    'இரு குடும்பங்கள் ஒன்றாகும் நாள். உங்கள் இருவரின் புதிய தொடக்கத்தைப் படங்களில் பதிக்கிறோம்.',
    'Engagement and couple photography in Mannargudi',
    'நிச்சயதார்த்தப் புகைப்படத்தில் மணமக்கள்',
  ],
  post10_0: [
    'திருமணப் புகைப்படங்கள்',
    'சுற்றமும் நட்பும் சூழ, நீங்கள் இருவரும் மட்டும் பகிர்ந்துகொண்ட அந்தப் புன்னகை.',
    'A wedding photograph from the studio collection',
    'திருமண விழாவில் மணமக்களின் புகைப்படம்',
  ],
  post11_0: [
    'படங்களும் பரிசுகளும்',
    'புகைப்படம் எடுப்பது முதல் அதை அச்சிட்டு, சட்டமிட்டுப் பரிசளிப்பது வரை ஒரே இடத்தில்.',
    'Studio photography, framing and photo gift options',
    'புகைப்படம், சட்டங்கள் மற்றும் பரிசுப் பொருட்கள்',
  ],
  post12_0: [
    'புகைப்படக் கோப்பைகள்',
    'இருவருக்கும் பிடித்த ஒரு படம். தினமும் அந்த நாளை நினைவூட்டும் காபிக் கோப்பைகள்.',
    'Personalised couple photo mugs',
    'ஜோடியின் படம் அச்சிட்ட கோப்பைகள்',
  ],
  post13_0: [
    'புகைப்படச் சட்டங்கள்',
    'குடும்பப்படம், குழந்தையின் முதல் சிரிப்பு, பட்டமளிப்பு என உங்கள் மனதுக்கு நெருக்கமான படங்களுக்கு ஏற்ற சட்டங்கள்.',
    'Custom photo frame designs',
    'விருப்பப்படி வடிவமைத்த புகைப்படச் சட்டங்கள்',
  ],
  post14_0: [
    'குழந்தைகள் தினம்',
    'எங்கள் ஸ்டுடியோவிலிருந்து செல்லக் குழந்தைகளுக்கு இனிய வாழ்த்துகள்.',
    'Children’s Day wishes from the studio',
    'தங்கம் ஸ்டுடியோவின் குழந்தைகள் தின வாழ்த்து',
  ],
  post15_0: [
    'படம் பதித்த டி-ஷர்ட்கள்',
    'குடும்ப விழாவுக்கோ நண்பர்களின் சந்திப்புக்கோ பிடித்த படத்தை டி-ஷர்ட்டில் அச்சிடலாம்.',
    'Personalised photo printing on T-shirts',
    'புகைப்படங்கள் அச்சிட்ட டி-ஷர்ட்கள்',
  ],
  post16_0: [
    'தீபாவளி',
    'எங்கள் ஸ்டுடியோவிலிருந்து உங்கள் குடும்பத்துக்கு இனிய தீபாவளி வாழ்த்துகள்.',
    'Deepavali greeting from Thangam Studio',
    'தங்கம் ஸ்டுடியோவின் தீபாவளி வாழ்த்து',
  ],
}

const films: Record<string, [string, string]> = {
  video1: ['உங்களுக்காக ஒரு பரிசு', 'படச் சட்டங்கள், கோப்பைகள், மெத்தைகள் எனப் பிடித்த படத்துடன் பரிசுகளை உருவாக்கலாம்.'],
  video2: ['வாழ்நாள் முழுதும்', 'குழந்தையின் முதல் அழுகை முதல் பட்டமளிப்பு வரை ஒரு குடும்பத்தின் கதை.'],
  video3: ['தலைமுறைகள் தோறும்', 'காலங்கள் மாறினாலும் நினைவுகள் மாறாது. 1971 முதல் உங்கள் குடும்பத்துடன் தங்கம்.'],
  video4: ['குட்டிக் கண்ணன்', 'கிருஷ்ண ஜெயந்திக்குக் கண்ணன் வேடமிட்ட குழந்தைகளுடன் ஒரு நாள்.'],
  video5: [
    'சிறிய பரிசுகள், நீங்கா நினைவுகள்',
    'சாவிக்கொத்து, புதிர் விளையாட்டு, மாயக் கோப்பை, சுவர்க் கடிகாரம் எனப் பல பரிசு யோசனைகள்.',
  ],
}

const englishPhotos = photoStories.map((photo) => ({ ...photo, alt: photos[photo.id]?.[2] ?? photo.alt }))
const tamilPhotos = englishPhotos.map((photo) => {
  const entry = photos[photo.id]
  return entry ? { ...photo, title: entry[0], description: entry[1], alt: entry[3] } : photo
})
const tamilFilms = videoStories.map((video) => {
  const entry = films[video.id]
  return entry ? { ...video, title: entry[0], description: entry[1] } : video
})
const tamilDate = new Intl.DateTimeFormat('ta-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
function displayTamilDate(value: string) {
  return value ? tamilDate.format(new Date(value)) : ''
}

export function useStories() {
  const { ta } = useLocale()
  return {
    photoStories: ta ? tamilPhotos : englishPhotos,
    videoStories: ta ? tamilFilms : videoStories,
    displayDate: ta ? displayTamilDate : displayDate,
  }
}
