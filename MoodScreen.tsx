import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

// ✅ SVG imports — assuming you're using react-native-svg-transformer
import BackArrow from '../assets/svg/backarrow.svg';
import ProgressBar from '../assets/svg/progressbar.svg';

// ✅ PNG imports — relative paths must be correct
const moods = [
  require('../assets/happy1.png'),
  require('../assets/sadface1.png'),
  require('../assets/angry(1)1.png'),
  require('../assets/neutralface1.png'),
  require('../assets/scared1.png'),
  require('../assets/confusion1.png'),
];

const MoodScreen = () => {
  const navigation = useNavigation();

  const handleEmojiPress = (mood: any) => {
    console.log('Selected Emoji:', mood);
    // navigation.navigate('NextScreen'); // Optional
  };

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <BackArrow width={24} height={24} />
        </TouchableOpacity>
        <ProgressBar width={200} height={24} />
      </View>

      {/* Title */}
      <Text style={styles.title}>How are you feeling today?</Text>

      {/* Emoji Grid */}
      <FlatList
        data={moods}
        numColumns={3}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.emojiGrid}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => handleEmojiPress(item)}
            style={styles.emojiWrapper}
          >
            <Image source={item} style={styles.emoji} resizeMode="contain" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default MoodScreen;

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#07198E',
    marginBottom: 20,
  },
  emojiGrid: {
    alignItems: 'center',
  },
  emojiWrapper: {
    margin: 15,
  },
  emoji: {
    width: 80,
    height: 80,
  },
});
