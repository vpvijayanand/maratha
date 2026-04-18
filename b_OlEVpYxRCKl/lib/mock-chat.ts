// ═══ MOCK CHAT DATA ═══
import type { ChatConversation, ChatMessage } from '@/types';

export const MOCK_CONVERSATIONS: ChatConversation[] = [
  {
    id: 'conv-1',
    participantId: 'priya-s',
    participantName: 'பிரியா',
    lastMessage: 'நன்றி, நாளை பேசலாம்!',
    lastMessageAt: '2026-04-18T09:30:00Z',
    unreadCount: 2,
  },
  {
    id: 'conv-2',
    participantId: 'meera-k',
    participantName: 'மீரா',
    lastMessage: 'Profile பார்த்தேன், நன்றாக உள்ளது',
    lastMessageAt: '2026-04-17T14:20:00Z',
    unreadCount: 0,
  },
  {
    id: 'conv-3',
    participantId: 'divya-n',
    participantName: 'திவ்யா',
    lastMessage: 'வணக்கம்! எப்படி இருக்கீங்க?',
    lastMessageAt: '2026-04-16T11:00:00Z',
    unreadCount: 1,
  },
];

export const MOCK_MESSAGES: Record<string, ChatMessage[]> = {
  'priya-s': [
    { id: 'm1', senderId: 'me', receiverId: 'priya-s', text: 'வணக்கம் பிரியா! உங்கள் profile பார்த்தேன்.', createdAt: '2026-04-18T09:00:00Z', read: true },
    { id: 'm2', senderId: 'priya-s', receiverId: 'me', text: 'வணக்கம்! நன்றி.', createdAt: '2026-04-18T09:10:00Z', read: true },
    { id: 'm3', senderId: 'me', receiverId: 'priya-s', text: 'நாளை phone-ல பேசலாமா?', createdAt: '2026-04-18T09:20:00Z', read: true },
    { id: 'm4', senderId: 'priya-s', receiverId: 'me', text: 'நன்றி, நாளை பேசலாம்!', createdAt: '2026-04-18T09:30:00Z', read: false },
  ],
  'meera-k': [
    { id: 'm5', senderId: 'meera-k', receiverId: 'me', text: 'வணக்கம்!', createdAt: '2026-04-17T14:00:00Z', read: true },
    { id: 'm6', senderId: 'me', receiverId: 'meera-k', text: 'வணக்கம் மீரா!', createdAt: '2026-04-17T14:10:00Z', read: true },
    { id: 'm7', senderId: 'meera-k', receiverId: 'me', text: 'Profile பார்த்தேன், நன்றாக உள்ளது', createdAt: '2026-04-17T14:20:00Z', read: true },
  ],
  'divya-n': [
    { id: 'm8', senderId: 'divya-n', receiverId: 'me', text: 'வணக்கம்! எப்படி இருக்கீங்க?', createdAt: '2026-04-16T11:00:00Z', read: false },
  ],
};
