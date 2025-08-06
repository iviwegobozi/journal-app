import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useFonts } from 'expo-font';

// SVG Bubbles
import Bubble1 from './assets/svg/bubble1.svg';
import Bubble2 from './assets/svg/bubble2.svg';
import Bubble3 from './assets/svg/bubble3.svg';
import Bubble4 from './assets/svg/bubble4.svg';
import Bubble5 from './assets/svg/bubble5.svg';
import Bubble6 from './assets/svg/bubble6.svg';
import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';



const WelcomeScreen = () => {
  const [fontsLoaded] = useFonts({
    Montserrat: require('./assets/fonts/MontserratBold.ttf'),
    Roboto: require('./assets/fonts/RobotoRegular.ttf'),
  });
  const navigation = useNavigation();
  const today = format(new Date(), 'EEEE, do MMMM');


  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      {/* Bubbles */}
      <Bubble1 width={200} height={200} style={{ position: 'absolute', top: 5, left: 200 }} />
      <Bubble6 width={80} height={100} style={{ position: 'absolute', top: 600, right: 80 }} />
      <Bubble3 width={180} height={180} style={{ position: 'absolute', top: 650, left: 210 }} />
      <Bubble4 width={150} height={150} style={{ position: 'absolute', top: 70, right: 240 }} />
      <Bubble5 width={80} height={100} style={{ position: 'absolute', top: 170, right: 230 }} />
      <Bubble2 width={220} height={220} style={{ position: 'absolute', bottom: 170, left: -100 }} />

      {/* Text */}

      <Text style={styles.paragraph}>
       {today}
      </Text>
        <Text style={styles.heading}>Ready to Journal?</Text>
      {/* Button */}
  <TouchableOpacity
  style={styles.buttonSave}
  onPress={() => navigation.navigate('Mood')} // 👈 Add this
>
  <Text style={styles.buttonTextSave}>Begin Journal</Text>
</TouchableOpacity>
  <TouchableOpacity style={styles.buttonHistory}>
    <Text style={styles.buttonTextHistory}>View Mood History</Text>
  </TouchableOpacity>

    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9FB58D',
    paddingHorizontal: 20,
    paddingTop: 80, // You can reduce or increase to move the content up or down
    justifyContent: 'center',
    alignItems: 'center', // center the content
  },

  heading: {
    fontFamily: 'Montserrat',
    fontSize: 28, // Make this bigger or smaller to adjust title size
    color: '#4F653E',
    textAlign: 'center',
    marginBottom: 15, // spacing between heading and paragraph
  },

  paragraph: {
    fontFamily: 'Roboto',
    fontSize: 16,
    color: '#0000008d',
    textAlign: 'center',
    paddingHorizontal: 10,
    marginBottom: 3, // space before the button
  },

  buttonSave: {
    backgroundColor: '#4F653E', // deep blue like your bubble
    paddingVertical: 15, // height of button
    paddingHorizontal: 40, // width of button
    borderRadius: 25, // make more or less rounded
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5, // Android shadow
  },
  buttonHistory:{
    backgroundColor: '#B86200', // deep blue like your bubble
    paddingVertical: 15, // height of button
    paddingHorizontal: 40, // width of button
    borderRadius: 25, // make more or less rounded
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5, // Android shadow
     marginTop: 15,
  },

  buttonTextSave: {
    color: '#ffffff',
    fontSize: 16,
    fontFamily: 'Montserrat',
    textAlign: 'center',
  },
  buttonTextHistory: {
    color: '#ffffff',
    fontSize: 16,
    fontFamily: 'Montserrat',
    textAlign: 'center',
  },
  
});
