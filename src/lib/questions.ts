import { business } from './business'
import { tamilAddress } from './locale'

export const questions = {
  en: [
    {
      q: 'Where is Thangam Studio in Mannargudi?',
      a: `Visit ${business.fullName} at ${business.address}, Tamil Nadu. We’ve been in Mannargudi since ${business.since}.`,
    },
    {
      q: 'How do I book a photographer?',
      a: `Call or WhatsApp ${business.phone} with the date, venue and occasion. We’ll check availability and discuss wedding, engagement, Valaikappu, family or studio photography with you.`,
    },
    {
      q: 'What does Thangam Flex need for a banner?',
      a: 'Send the size, your preferred photograph, the exact wording and the date you need it. Let us know where the banner will be displayed so we can discuss the design and price.',
    },
    {
      q: 'Can I turn a family photo into a gift?',
      a: 'Yes. We make photo prints, laminated photos, custom frames, mugs, cushions and printed T-shirts. Share your photo and the gift you have in mind so we can check the image quality and confirm the cost.',
    },
  ],
  ta: [
    {
      q: 'மன்னார்குடியில் தங்கம் ஸ்டுடியோ எங்கே உள்ளது?',
      a: `எங்கள் முகவரி — ${tamilAddress}. ${business.since} முதல் மன்னார்குடியில் இயங்கி வருகிறோம்.`,
    },
    {
      q: 'புகைப்படம் எடுக்க முன்பதிவு செய்வது எப்படி?',
      a: `${business.phone} என்ற எண்ணுக்கு அழைக்கவும் அல்லது வாட்ஸ்அப்பில் விழா, தேதி, இடத்தை அனுப்பவும். திருமணம், நிச்சயதார்த்தம், வளைகாப்பு, குடும்பப் படம் அல்லது ஸ்டுடியோ படப்பிடிப்புக்கான நேரத்தையும் கட்டணத்தையும் பேசலாம்.`,
    },
    {
      q: 'ஃப்ளெக்ஸ் பேனர் அச்சிட என்ன அனுப்ப வேண்டும்?',
      a: 'பேனரின் அளவு, புகைப்படம், அச்சிட வேண்டிய வாசகம், தேவைப்படும் தேதி ஆகியவற்றை அனுப்புங்கள். பேனரை எங்கே வைக்கப் போகிறீர்கள் என்று சொன்னால் வடிவமைப்பு மற்றும் கட்டணத்தைப் பற்றிப் பேசலாம்.',
    },
    {
      q: 'குடும்பப் படத்தைப் பரிசாக மாற்ற முடியுமா?',
      a: 'ஆம். புகைப்பட அச்சு, லேமினேஷன், சட்டங்கள், கோப்பைகள், மெத்தைகள், டி-ஷர்ட்கள் எனப் பல வாய்ப்புகள் உள்ளன. உங்கள் படத்தையும் பரிசு விவரத்தையும் அனுப்பினால் படத்தின் தரத்தைப் பார்த்துக் கட்டணத்தைத் தெரிவிப்போம்.',
    },
  ],
}
