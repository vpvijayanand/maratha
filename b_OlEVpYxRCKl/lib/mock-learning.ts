// ═══ MOCK LEARNING DATA ═══
import type { LearningArticle } from '@/types';

export const MOCK_LEARNING: LearningArticle[] = [
  {
    id: 'learn-1',
    title: 'Understanding Tamil Astrology Basics',
    titleTamil: 'தமிழ் ஜோதிடத்தின் அடிப்படைகள்',
    content: 'Tamil astrology (Jyotish Shastra) is an ancient science that uses the positions of celestial bodies at the time of birth to determine personality traits, compatibility, and life events. The key components include Rasi (zodiac sign), Natchathiram (birth star), and Lagna (ascendant). Understanding these basics helps in making informed matrimonial decisions.\n\nThe 12 Rasis represent different zodiac signs, each governed by a specific planet. The 27 Natchathirams divide the zodiac into smaller sections, providing more precise astrological readings.',
    contentTamil: 'தமிழ் ஜோதிடம் (ஜோதிட சாஸ்திரம்) என்பது ஒரு பண்டைய அறிவியல் ஆகும், இது பிறப்பின் போது வான் பொருள்களின் நிலைகளைப் பயன்படுத்தி ஆளுமை பண்புகள், பொருத்தம் மற்றும் வாழ்க்கை நிகழ்வுகளை தீர்மானிக்கிறது.',
    category: 'astrology',
    image: '/placeholder.jpg',
    createdAt: '2026-03-15T10:00:00Z',
  },
  {
    id: 'learn-2',
    title: 'The 10 Poruthams Explained',
    titleTamil: 'பத்து பொருத்தங்கள் விளக்கம்',
    content: 'In Tamil matrimonial tradition, 10 Poruthams (compatibility factors) are checked between prospective bride and groom. These are: Dinam, Ganam, Mahendram, Stree-Deergham, Yoni, Rasi, Rasiyathipathi, Vashya, Rajju, and Vedha. A minimum of 6 out of 10 poruthams is traditionally considered acceptable for marriage.',
    contentTamil: 'தமிழ் திருமண பாரம்பரியத்தில், வரன் மற்றும் மணமகளுக்கு இடையே 10 பொருத்தங்கள் சரிபார்க்கப்படும்.',
    category: 'astrology',
    image: '/placeholder.jpg',
    createdAt: '2026-03-10T10:00:00Z',
  },
  {
    id: 'learn-3',
    title: 'History of the Mathat Community',
    titleTamil: 'மதத் சமூகத்தின் வரலாறு',
    content: 'The Mathat community has a rich cultural heritage spanning centuries across Tamil Nadu. Known for their contributions to trade, education, and temple arts, the community has maintained strong family values and traditions.',
    contentTamil: 'மதத் சமூகம் தமிழ்நாடு முழுவதும் பல நூற்றாண்டுகளாக பரவியுள்ள ஒரு வளமான கலாச்சார பாரம்பரியத்தைக் கொண்டுள்ளது.',
    category: 'history',
    image: '/placeholder.jpg',
    createdAt: '2026-03-05T10:00:00Z',
  },
  {
    id: 'learn-4',
    title: 'Traditional Vedic Wedding Rituals',
    titleTamil: 'பாரம்பரிய வேத திருமண சடங்குகள்',
    content: 'A Tamil wedding is a beautiful blend of Vedic rituals and cultural traditions. Key ceremonies include Muhurtham (auspicious time), Kanyadaanam (giving away the bride), Mangalya Dharanam (tying the sacred thread), and Saptapadi (seven steps).',
    contentTamil: 'தமிழ் திருமணம் என்பது வேத சடங்குகள் மற்றும் கலாச்சார மரபுகளின் அழகான கலவையாகும்.',
    category: 'rituals',
    image: '/placeholder.jpg',
    createdAt: '2026-02-28T10:00:00Z',
  },
  {
    id: 'learn-5',
    title: 'Tamil Kolam Art and Its Significance',
    titleTamil: 'தமிழ் கோலம் கலை மற்றும் அதன் முக்கியத்துவம்',
    content: 'Kolam is a traditional South Indian art form drawn using rice flour at the entrance of homes. It represents prosperity, beauty, and is believed to invite positive energy.',
    contentTamil: 'கோலம் என்பது வீடுகளின் நுழைவாயிலில் அரிசி மாவு பயன்படுத்தி வரையப்படும் ஒரு பாரம்பரிய தென்னிந்திய கலை வடிவமாகும்.',
    category: 'culture',
    image: '/placeholder.jpg',
    createdAt: '2026-02-20T10:00:00Z',
  },
];

export const LEARNING_CATEGORIES = [
  { key: 'all', label: 'அனைத்தும்', labelEn: 'All' },
  { key: 'culture', label: 'கலாச்சாரம்', labelEn: 'Culture' },
  { key: 'astrology', label: 'ஜோதிடம்', labelEn: 'Astrology' },
  { key: 'history', label: 'வரலாறு', labelEn: 'History' },
  { key: 'rituals', label: 'சடங்குகள்', labelEn: 'Rituals' },
];
