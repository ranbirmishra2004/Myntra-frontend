import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import ProductCard from './ProductCard';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../hooks/useTheme';
import { products } from '../../mockData';

const sections = [
  {
    title: 'Best of Menswear',
    products: ['1', '2', '3', '4', '9', '10'].map(id => products[id]),
  },
  {
    title: 'Trending in Women',
    products: ['5', '6', '7', '8', '11', '12'].map(id => products[id]),
  },
];

const ProductSections = ({ navigation }) => {
  const theme = useTheme();

  const handleProductPress = (product) => {
    navigation.navigate('ProductDetailScreen', { product });
  };

  const renderSection = ({ item }) => (
    <View style={[styles.section, { backgroundColor: theme.primary }]}>
      <SectionHeader title={item.title} />
      <FlatList
  data={Array.isArray(item.products) ? item.products : []}
  renderItem={({ item }) => (
    <ProductCard product={item} onPress={handleProductPress} />
  )}
  keyExtractor={(item, index) => item?._id?.toString() || index.toString()}
  numColumns={2}
  columnWrapperStyle={styles.row}
  contentContainerStyle={styles.listContainer}
/>

    </View>
  );

  return (
    <FlatList
      data={sections}
      renderItem={renderSection}
      keyExtractor={(item) => item.title}
    />
  );
};

const styles = StyleSheet.create({
  section: {
    paddingVertical: 15,
  },
  listContainer: {
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  row: {
    justifyContent: 'space-between',
  },
});

export default ProductSections;
