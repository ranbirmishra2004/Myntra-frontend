import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const LuxeBanner = ({ navigation }) => {
  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'Luxe Collection' });
  };

  return (
    <View style={styles.container}>
      <SectionHeader title="LUXE" onViewAll={handleViewAll} />
      <Pressable style={styles.imageWrapper} onPress={() => navigation.navigate('LuxeScreen')}>
        <Image
          source={ImageAssets.BannersImages?.bg2} // Using a local asset
          style={styles.bannerImage}
        />
        <View style={styles.overlay}>
          <Text style={styles.luxeText}>LUXE</Text>
          <Text style={styles.tagline}>Premium Fashion</Text>
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    // paddingHorizontal: 12, // Remove paddingHorizontal to let image take full width
    backgroundColor: '#000',
  },
  imageWrapper: {
    height: 200, // Fixed height for the image container
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', // Ensures content doesn't spill out
  },
  bannerImage: {
    width: '100%',
    height: '100%', // Take full height of imageWrapper
    resizeMode: 'cover', // Cover the area, don't just contain
    opacity: 0.6,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject, // Position overlay absolutely to cover the image
    justifyContent: 'center',
    alignItems: 'center',
  },
  luxeText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    fontFamily: 'serif', // Ensure font is available or fallback will occur
  },
  tagline: {
    fontSize: 16,
    color: '#fff',
    fontFamily: 'serif',
    letterSpacing: 2,
    marginTop: 10,
  },
});

export default LuxeBanner;
