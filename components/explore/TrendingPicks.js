import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import ProductCard from './ProductCard';
import SectionHeader from '../home/SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

const TrendingPicks = ({ products, navigation }) => {
  const { theme } = useTheme();

  const handleProductPress = (product) => {
    navigation.navigate('ProductDetailScreen', { product });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="TRENDING PICKS" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContainer}>
        {products.map((product) => (
          <ProductCard key={product._id} product={product} onPress={handleProductPress} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  listContainer: {
    paddingLeft: 20,
    paddingTop: 10,
  },
});

export default TrendingPicks;
