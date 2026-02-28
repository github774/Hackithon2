export interface User {
  id: string;
  handle: string;
  avatar?: string;
  personalityTags: string[];
  publicStanding: 'Good' | 'Caution' | 'Low';
  location?: string;
}

export interface Match extends User {
  compatibilityScore: number;
  x: number;
  y: number;
}

export interface Question {
  id: number;
  text: string;
  leftLabel: string;
  rightLabel: string;
  type: 'global' | 'niche';
}

export interface HangoutPlan {
  id: string;
  partnerId: string;
  city: string;
  day: string;
  time: string;
  activity: string;
  status: 'suggested' | 'accepted' | 'finalized';
}
