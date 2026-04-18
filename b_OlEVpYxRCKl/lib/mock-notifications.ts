// ═══ MOCK NOTIFICATIONS DATA ═══
import type { Notification } from '@/types';

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'interest_received',
    title: 'ஆர்வம் பெறப்பட்டது',
    message: 'பிரியா உங்கள் சுயவிவரத்தில் ஆர்வம் தெரிவித்துள்ளார்',
    read: false,
    createdAt: '2026-04-18T08:00:00Z',
    link: '/profile/priya-s',
  },
  {
    id: 'n2',
    type: 'match_found',
    title: 'புதிய பொருத்தம்!',
    message: 'மீரா உடன் 8/10 பொருத்தம் கண்டறியப்பட்டது',
    read: false,
    createdAt: '2026-04-17T15:00:00Z',
    link: '/matches',
  },
  {
    id: 'n3',
    type: 'message',
    title: 'புதிய செய்தி',
    message: 'திவ்யா உங்களுக்கு ஒரு செய்தி அனுப்பியுள்ளார்',
    read: true,
    createdAt: '2026-04-16T11:00:00Z',
    link: '/chat/divya-n',
  },
  {
    id: 'n4',
    type: 'profile_approved',
    title: 'சுயவிவரம் அங்கீகரிக்கப்பட்டது',
    message: 'உங்கள் சுயவிவரம் நிர்வாகியால் அங்கீகரிக்கப்பட்டது',
    read: true,
    createdAt: '2026-04-15T10:00:00Z',
  },
  {
    id: 'n5',
    type: 'system',
    title: 'வரவேற்கிறோம்!',
    message: 'Mathat தளத்திற்கு வரவேற்கிறோம்! உங்கள் சுயவிவரத்தை நிறைவு செய்யுங்கள்.',
    read: true,
    createdAt: '2026-04-10T10:00:00Z',
    link: '/profile/create',
  },
];
