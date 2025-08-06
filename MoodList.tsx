// MoodList.tsx

import React from 'react';
import { View, Text } from 'react-native';
import { MoodOptionWithTimestamp } from './types';

interface MoodListProps {
  moodList: MoodOptionWithTimestamp[];
}

export default function MoodList({ moodList }: MoodListProps) {
  if (moodList.length === 0) {
    return <Text>No moods recorded yet.</Text>;
  }

  return (
    <View>
      {moodList.map((item, index) => (
        <Text key={index}>
          {item.mood.emoji} {item.mood.description} — {new Date(item.timestamp).toLocaleString()}
        </Text>
      ))}
    </View>
  );
}
