import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../src/hooks/useTheme';
import ProductCard from './ProductCard'; // Assuming ProductCard can display basic product info

const getStyles = (theme) => StyleSheet.create({
  container: {
    marginVertical: 20,
    backgroundColor: theme.primary,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  list: {
    paddingLeft: 10,
    paddingRight: 10,
  },
  // ProductCard styles are handled by ProductCard component itself
});

const RecommendationCarousel = ({ products }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation();

  if (!products || products.length === 0) {
    return null;
  }

  const handleProductPress = (product) => {
    navigation.push('ProductDetailScreen', { product }); // Use push to allow navigating to new product details
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>You May Also Like</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item._id.toString()}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={handleProductPress} />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

export default RecommendationCarousel;