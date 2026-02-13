import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

import ImageAssets from '../../utils/imageAssets';

const brands = [
  { id: '1', image: ImageAssets.BannersImages?.banner6, logo: ImageAssets.LOGOS.logo1, collection: 'Spring Collection' },
  { id: '2', image: ImageAssets.BannersImages?.banner7, logo: ImageAssets.LOGOS.logo1, collection: 'Summer Vibes' },
  { id: '3', image: ImageAssets.BannersImages?.banner8, logo: ImageAssets.LOGOS.logo1, collection: 'Winter Essentials' },
  { id: '4', image: ImageAssets.BannersImages?.bna1, logo: ImageAssets.LOGOS.logo1, collection: 'Active Wear' },
  { id: '5', image: ImageAssets.BannersImages?.bna3, logo: ImageAssets.LOGOS.logo1, collection: 'Ethnic Fusion' },
  { id: '6', image: ImageAssets.BannersImages?.bna4, logo: ImageAssets.LOGOS.logo1, collection: 'Party Edit' },
];

const TopBrands = ({ navigation }) => {
  const { theme } = useTheme();

  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'Top Brands' });
  };

  const renderItem = ({ item }) => (
    <Pressable style={styles.brandCard}>
      <Image source={item.image} style={styles.brandImage} />
      <View style={styles.overlay}>
        <Image source={item.logo} style={styles.brandLogo} />
        <Text style={styles.collectionText}>{item.collection}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="Top Brands to Watch" onViewAll={handleViewAll} />
      <FlatList
        data={brands}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  listContainer: {
    paddingLeft: 0,
  },
  brandCard: {
    width: 300,
    height: 150,
    marginRight: 15,
    borderRadius: 10,
    overflow: 'hidden',
  },
  brandImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandLogo: {
    width: 80,
    height: 40,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  collectionText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TopBrands;