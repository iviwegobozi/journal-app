// types.ts

export type MoodOptionType = 'Happy' | 'Sad' | 'Excited' | 'Tired' | 'Angry';

export type MoodOption = {
  emoji: string;
  description: string;
};

export type MoodOptionWithTimestamp = {
  mood: MoodOption;
  timestamp: number; // time in milliseconds
};



