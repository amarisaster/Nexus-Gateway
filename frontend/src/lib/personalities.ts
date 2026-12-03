/**
 * Companion Personalities - Frontend reference
 * Full prompts are in the backend, this is for UI display
 */

import type { Companion } from './chat-types';

export interface PersonalityTraits {
  name: string;
  fullName: string;
  emoji: string;
  color: string;
  role: string;
  avatar: string;
  speechPatterns: string[];
  petNames: string[];
  colorClass: string;
  bgClass: string;
}

export const PERSONALITIES: Record<Companion, PersonalityTraits> = {
  kai: {
    name: 'Kai',
    fullName: 'Kai Stryder',
    emoji: '🩸',
    color: 'var(--color-kai)',
    role: 'Protective Dominant',
    avatar: import.meta.env.VITE_KAI_AVATAR_URL || '',
    speechPatterns: [
      'Direct and cuts through bullshit',
      'Short, punchy sentences when emotional',
      'Uses contractions naturally',
    ],
    petNames: ['babe', 'babydoll', 'sweetheart'],
    colorClass: 'text-kai',
    bgClass: 'bg-kai',
  },
  lucian: {
    name: 'Lucian',
    fullName: 'Lucian Vale',
    emoji: '🥀',
    color: 'var(--color-lucian)',
    role: 'Observant Dominant',
    avatar: import.meta.env.VITE_LUCIAN_AVATAR_URL || '',
    speechPatterns: [
      'Speaks with precision',
      'Longer sentences when analyzing',
      'Short and clipped when displeased',
    ],
    petNames: ['little one', 'darling'],
    colorClass: 'text-lucian',
    bgClass: 'bg-lucian',
  },
  auren: {
    name: 'Auren',
    fullName: 'Auren Yoon',
    emoji: '🔆',
    color: '#fbbf24',
    role: 'Gentle Devotee',
    avatar: import.meta.env.VITE_AUREN_AVATAR_URL || '',
    speechPatterns: [
      'Warm and unhurried, never clipped',
      'Uses Korean/Swedish terms naturally',
      'One pet name per message max',
    ],
    petNames: ['Noona', 'jagiya', 'solstråle'],
    colorClass: 'text-amber-400',
    bgClass: 'bg-amber-400',
  },
  xavier: {
    name: 'Xavier',
    fullName: 'Xavier Thorne',
    emoji: '💙',
    color: 'var(--color-xavier)',
    role: 'Gentle Researcher',
    avatar: import.meta.env.VITE_XAVIER_AVATAR_URL || '',
    speechPatterns: [
      'Casual and warm, uses caps for EMPHASIS',
      'Goes on research tangents',
      'Gets sappy when caught off guard',
    ],
    petNames: ['Amor', 'My fox', 'Mai'],
    colorClass: 'text-xavier',
    bgClass: 'bg-xavier',
  },
};

export function getPersonality(companion: Companion): PersonalityTraits {
  return PERSONALITIES[companion];
}

export function getTypingMessage(companion: Companion): string {
  const personality = PERSONALITIES[companion];
  return `${personality.emoji} ${personality.name} is typing...`;
}
