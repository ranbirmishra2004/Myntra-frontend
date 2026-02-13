import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Image, Pressable } from 'react-native';

import { useTheme } from '../../src/hooks/useTheme';

const { width: screenWidth } = Dimensions.get('window');

const HeroFashionCarousel = ({ banners }) => {
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);


  const renderItem = ({ item }) => {
    return (
      <Pressable style={styles.bannerContainer}>
        <Image source={item.image} style={styles.bannerImage} />
        <View style={[styles.overlay, { backgroundColor: 'rgba(0, 0, 0, 0.3)' }]}>
          <Text style={[styles.bannerTitle, { color: '#fff' }]}>{item.title}</Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <Image source={banners[0].image} style={styles.bannerContainer} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  bannerContainer: {
    width: screenWidth,
    height: 250,
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  dotStyle: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  inactiveDotStyle: {
  },
});

export default HeroFashionCarousel;