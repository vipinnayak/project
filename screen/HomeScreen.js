import React from 'react';
import { View, Text, StyleSheet, Dimensions, Image, TouchableOpacity } from 'react-native';
import Swiper from 'react-native-swiper';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    title: 'Insurance claim online',
    image: require('../assets/ad9.png'),
    caption: 'Hassle-free claim process at your fingertips.',
  },
  {
    title: 'Fast and Secure',
    image: require('../assets/ad8.png'),
    caption: 'Your data is safe and processed quickly.',
  },
  {
    title: 'Support Anytime',
    image: require('../assets/ad10.png'),
    caption: 'Get help from experts 24/7.',
  },
];

const HomeScreen = () => {
  return (
    <Swiper loop autoplay showsPagination activeDotColor="#007bff">
      {slides.map((slide, index) => (
        <View key={index} style={styles.slide}>
          
          {/* White background container for image */}
          <View style={styles.imageContainer}>
            <Image source={slide.image} style={styles.image} resizeMode="contain" />
          </View>

          <Text style={styles.title}>{slide.title}</Text>
          <Text style={styles.caption}>{slide.caption}</Text>
        </View>
      ))}
    </Swiper>
  );
};

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    backgroundColor: '#ffe9e9',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  imageContainer: {
  backgroundColor: '#fff',
  borderRadius: 20,
  padding: 10,
  // marginBottom: 30,
  // elevation: 5, 
  // shadowColor: '#000', 
  // shadowOffset: { width: 1, height: 2 },
  // shadowOpacity: 0.2,
  // shadowRadius: 5,
  // alignSelf: 'center',     
  width: '85%',             
  maxWidth: 350,            
},
  image: {
    width: 250,
    height: 480,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  caption: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#003366',
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 30,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default HomeScreen;
