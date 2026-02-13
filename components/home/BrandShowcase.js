import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

import ImageAssets from '../../utils/imageAssets';

const brands = [
  { name: 'Brand 1', image: ImageAssets.Woman.brandsForHim1, discount: 'Min 40% Off' },
  { name: 'Brand 2', image: ImageAssets.Woman.brandsForHim2, discount: 'Min 50% Off' },
  { name: 'Brand 3', image: ImageAssets.Woman.brandsForHim3, discount: 'Min 60% Off' },
  { name: 'Brand 4', image: ImageAssets.Woman.brandsForHim4, discount: 'Min 30% Off' },
  { name: 'Brand 5', image: ImageAssets.Woman.brandsForHim5, discount: 'Min 45% Off' },
];

const BrandShowcase = ({ navigation }) => {
  const theme = useTheme();

  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'Brand Showcase' });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="Top Brands" onViewAll={handleViewAll} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContainer}>
        {brands.map((brand, index) => (
          <Pressable key={index} style={[styles.card, { backgroundColor: theme.secondary, shadowColor: theme.text }]} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: `Shop ${brand.name}`, searchTerm: brand.name })}>
            <Image source={brand.image} style={styles.brandImage} />
            <View style={styles.brandInfo}>
              <Text style={[styles.brandName, { color: theme.text }]}>{brand.name}</Text>
              <Text style={[styles.discountText, { color: theme.accent }]}>{brand.discount}</Text>
            </View>
          </Pressable>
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
  listContainer: {
    paddingLeft: 0,
    paddingTop: 10,
  },
  card: {
    width: 180,
    marginRight: 15,
    borderRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  brandImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  brandInfo: {
    padding: 12,
  },
  brandName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  discountText: {
    fontSize: 14,
    marginTop: 4,
  },
});

export default BrandShowcase;
