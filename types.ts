
export interface Contact {
  id: string;
  name: string;
  phoneNumber: string;
  category: ContactCategory;
  email?: string;
}

export type ContactCategory = 'Family' | 'Friend' | 'Work' | 'Other';

export const CATEGORY_LABELS: Record<ContactCategory, string> = {
    Family: '가족',
    Friend: '친구',
    Work: '직장',
    Other: '기타'
};

export const CATEGORY_COLORS: Record<ContactCategory, string> = {
    Family: 'bg-pink-100 text-pink-800',
    Friend: 'bg-blue-100 text-blue-800',
    Work: 'bg-purple-100 text-purple-800',
    Other: 'bg-gray-100 text-gray-800'
};

export interface Note {
    name: string;
    octave: number;
    frequency: number;
    midi: number;
}

export enum Level {
    Beginner = 'Beginner',
    Intermediate = 'Intermediate',
    Advanced = 'Advanced',
}

export enum PitchResult {
    Perfect = 'Perfect',
    Close = 'Close',
    Miss = 'Miss',
    None = 'None',
}

export interface GameResult {
    correct: number;
    total: number;
    score: number;
    maxCombo: number;
}
