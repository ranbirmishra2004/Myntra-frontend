import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const banners = [
  {
    image: ImageAssets.BannersImages?.banner1,
    title: 'UP TO 70% OFF',
    subtitle: 'On Western Wear',
    buttonText: 'Shop Now',
  },
  {
    image: ImageAssets.BannersImages?.banner2,
    title: 'FLAT 50% OFF',
    subtitle: 'On Sarees',
    buttonText: 'Explore',
  },
  {
    image: ImageAssets.BannersImages?.banner6,
    title: 'NEW SEASON',
    subtitle: 'Fresh Arrivals',
    buttonText: 'Discover',
  },
  {
    image: ImageAssets.BannersImages?.banner7,
    title: 'ACCESSORY BLING',
    subtitle: 'Bags & Jewelry',
    buttonText: 'Shop Now',
  },
];

const PromotionalBanner = ({ navigation }) => {
  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'Promotional Offers' });
  };

  return (
    <View style={styles.container}>
      <SectionHeader title="PROMOTIONAL OFFERS" onViewAll={handleViewAll} />
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
        {banners.map((banner, index) => (
          <View key={index} style={styles.bannerContainer}>
            <Image source={banner.image} style={styles.bannerImage} />
            <View style={styles.overlay}>
              <Text style={styles.title}>{banner.title}</Text>
              <Text style={styles.subtitle}>{banner.subtitle}</Text>
              <View style={styles.button}>
                <Text style={styles.buttonText}>{banner.buttonText}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  bannerContainer: {
    width: 360,
    height: 250,
    position: 'relative',
    marginRight: 10,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 10,
    borderRadius: 5,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#fff',
    fontSize: 16,
  },
  button: {
    marginTop: 10,
    backgroundColor: '#ff3f6c',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default PromotionalBanner;