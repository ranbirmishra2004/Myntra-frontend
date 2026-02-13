import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

import ImageAssets from '../../utils/imageAssets';

const data = [
  { id: '1', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product6), highlighted: true, title: 'Street Style' },
  { id: '2', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product7), highlighted: false, title: 'Ethnic Wear' },
  { id: '3', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product8), highlighted: false, title: 'Casual Looks' },
  { id: '4', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product9), highlighted: true, title: 'Party Outfits' },
];

const TrendingNow = ({ navigation }) => {
  const { theme } = useTheme();
  const leftColumn = data.filter((_, i) => i % 2 === 0);
  const rightColumn = data.filter((_, i) => i % 2 !== 0);

  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'Trending Now' });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="Trending Now" onViewAll={handleViewAll} />
      <View style={styles.grid}>
        <View style={styles.column}>
          {leftColumn.map((item) => (
            <Pressable key={item.id} style={[styles.card, { shadowColor: theme.text }]} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.title, searchTerm: item.title })}>
              <Image source={item.image} style={styles.image} />
              <View style={styles.overlay}>
                <Text style={styles.cardTitle}>{item.title}</Text>
              </View>
              {item.highlighted && <View style={[styles.highlightedTag, { backgroundColor: theme.accent }]} />}
            </Pressable>
          ))}
        </View>
        <View style={styles.column}>
          {rightColumn.map((item) => (
            <Pressable key={item.id} style={[styles.card, { shadowColor: theme.text }]} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.title, searchTerm: item.title })}>
              <Image source={item.image} style={styles.image} />
              <View style={styles.overlay}>
                <Text style={styles.cardTitle}>{item.title}</Text>
              </View>
              {item.highlighted && <View style={[styles.highlightedTag, { backgroundColor: theme.accent }]} />}
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#F5F5DC',
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 0,
    paddingTop: 10,
  },
  column: {
    width: '48%',
  },
  card: {
    marginBottom: 15,
    borderRadius: 8,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: undefined,
    aspectRatio: 3 / 4,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 10,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  highlightedTag: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});

export default TrendingNow;