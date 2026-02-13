import React from 'react';
import { View, StyleSheet, ScrollView, Image, Pressable } from 'react-native';
import SectionHeader from '../home/SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

import ImageAssets from '../../utils/imageAssets';

const trendingNow = [
  { image: ImageAssets.Woman.western1 },
  { image: ImageAssets.Woman.western2 },
  { image: ImageAssets.Woman.western3 },
];

const premiumBrands = [
  { image: ImageAssets.BannersImages?.bn1 },
  { image: ImageAssets.BannersImages?.bn2 },
  { image: ImageAssets.BannersImages?.bn3 },
];

const limitedTimeDeals = [
  { image: ImageAssets.BannersImages?.bna1 },
  { image: ImageAssets.BannersImages?.bna3 },
];

const festivalPicks = [
  { image: ImageAssets.BannersImages?.ban1 },
  { image: ImageAssets.BannersImages?.ban2 },
];

const FeaturedFashionZones = () => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="Trending Now" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carousel}>
        {trendingNow.map((item, index) => (
          <Pressable key={index} style={styles.trendingCard}>
            <Image source={item.image} style={styles.trendingImage} />
          </Pressable>
        ))}
      </ScrollView>

      <SectionHeader title="Premium Brands" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carousel}>
        {premiumBrands.map((item, index) => (
          <Pressable key={index} style={styles.brandCard}>
            <Image source={item.image} style={styles.brandImage} />
          </Pressable>
        ))}
      </ScrollView>

      <SectionHeader title="Limited Time Deals" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carousel}>
        {limitedTimeDeals.map((item, index) => (
          <Pressable key={index} style={styles.dealCard}>
            <Image source={item.image} style={styles.dealImage} />
          </Pressable>
        ))}
      </ScrollView>

      <SectionHeader title="Festival Picks" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carousel}>
        {festivalPicks.map((item, index) => (
          <Pressable key={index} style={styles.festivalCard}>
            <Image source={item.image} style={styles.festivalImage} />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
  },
  carousel: {
    paddingLeft: 20,
    paddingTop: 10,
    marginBottom: 15,
  },
  trendingCard: {
    width: 150,
    height: 220,
    marginRight: 15,
    borderRadius: 8,
  },
  trendingImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  brandCard: {
    width: 120,
    height: 60,
    marginRight: 15,
    borderRadius: 8,
  },
  brandImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    resizeMode: 'contain',
  },
  dealCard: {
    width: 280,
    height: 140,
    marginRight: 15,
    borderRadius: 8,
  },
  dealImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  festivalCard: {
    width: 320,
    height: 160,
    marginRight: 15,
    borderRadius: 8,
  },
  festivalImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
});

export default FeaturedFashionZones;