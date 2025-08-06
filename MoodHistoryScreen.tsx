// MoodHistoryScreen.tsx

import React from 'react';
import { View, Text } from 'react-native';
import { MoodOptionWithTimestamp } from './types';
import MoodList from './MoodList';

interface MoodHistoryScreenProps {
  moodList: MoodOptionWithTimestamp[];
}

export default function MoodHistoryScreen({ moodList }: MoodHistoryScreenProps) {
  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Your Mood History</Text>
      <MoodList moodList={moodList} />
    </View>
  );
}
