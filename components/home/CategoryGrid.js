import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

import ImageAssets from '../../utils/imageAssets';

const categories = [
  { id: '1', label: 'Men', image: ImageAssets.Woman.brandsForHim1 },
  { id: '2', label: 'Women', image: ImageAssets.Woman.forHer1 },
  { id: '3', label: 'Kids', image: ImageAssets.Woman.category1 },
  { id: '4', label: 'Beauty', image: ImageAssets.Woman.category2 },
  { id: '5', label: 'Home & Living', image: ImageAssets.Woman.category3 },
  { id: '6', label: 'Accessories', image: ImageAssets.Woman.category4 },
  { id: '7', label: 'Classics', image: ImageAssets.images.classics },
  { id: '8', label: 'Dresses', image: ImageAssets.images.dresses },
  { id: '9', label: 'Hijabs', image: ImageAssets.images.hijabs },
  { id: '10', label: 'Loungewear', image: ImageAssets.images.loungewear },
  { id: '11', label: 'Shades', image: ImageAssets.images.shades },
  { id: '12', label: 'Tops', image: ImageAssets.images.tops },
];

const CategoryGrid = ({ navigation }) => {
  const theme = useTheme();

  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'All Categories' });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="Shop by Category" onViewAll={handleViewAll} />
      <View style={styles.grid}>
        {categories.map((item) => (
          <Pressable key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={[styles.label, { color: theme.text }]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  card: {
    width: '30%',
    aspectRatio: 1,
    marginBottom: 15,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '70%',
    borderRadius: 10,
  },
  label: {
    marginTop: 8,
    fontWeight: '500',
    fontSize: 14,
    textAlign: 'center',
  },
});

export default CategoryGrid;