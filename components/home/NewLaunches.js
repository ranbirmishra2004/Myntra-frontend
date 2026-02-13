import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable, Dimensions } from 'react-native';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

import ImageAssets from '../../utils/imageAssets';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = screenWidth / 2.2;

const products = [
  { _id: '1', images: [ImageAssets.ProductsImages.product1], brand: 'Brand X', name: 'Fresh Arrival Tee', price: 1299, originalPrice: 1999, discount: 35, averageRating: 4.1, totalReviews: 150 },
  { _id: '2', images: [ImageAssets.ProductsImages.product2], brand: 'Brand Y', name: 'Latest Sneakers', price: 2499, originalPrice: 3499, discount: 29, averageRating: 4.5, totalReviews: 300 },
  { _id: '3', images: [ImageAssets.ProductsImages.product3], brand: 'Brand Z', name: 'Just In Jacket', price: 3999, originalPrice: 5999, discount: 33, averageRating: 4.2, totalReviews: 200 },
  { _id: '4', images: [ImageAssets.ProductsImages.product4], brand: 'Brand W', name: 'New Edition Watch', price: 4999, originalPrice: 6999, discount: 29, averageRating: 4.8, totalReviews: 500 },
  { _id: '5', images: [ImageAssets.ProductsImages.product5], brand: 'Brand A', name: 'Stylish Hoodie', price: 1599, originalPrice: 2499, discount: 36, averageRating: 3.9, totalReviews: 100 },
  { _id: '6', images: [ImageAssets.ProductsImages.product6], brand: 'Brand B', name: 'Sporty Tracksuit', price: 2999, originalPrice: 4499, discount: 33, averageRating: 4.3, totalReviews: 220 },
  { _id: '7', images: [ImageAssets.Woman.andresJasso], brand: 'Brand C', name: 'Summer Dress', price: 1799, originalPrice: 2999, discount: 40, averageRating: 4.6, totalReviews: 310 },
  { _id: '8', images: [ImageAssets.Man.hoodieInBlue2], brand: 'Brand D', name: 'Blue Hoodie', price: 1499, originalPrice: 2299, discount: 35, averageRating: 4.0, totalReviews: 180 },
  { _id: '9', images: [ImageAssets.Accessories.shoes5], brand: 'Brand E', name: 'Casual Shoes', price: 1999, originalPrice: 2999, discount: 33, averageRating: 4.4, totalReviews: 270 },
  { _id: '10', images: [ImageAssets.Bags.bag10], brand: 'Brand F', name: 'Luxury Handbag', price: 5999, originalPrice: 9999, discount: 40, averageRating: 4.7, totalReviews: 450 },
  { _id: '11', images: [ImageAssets.Jewelry.jewllery9], brand: 'Brand G', name: 'Gold Earrings', price: 999, originalPrice: 1499, discount: 33, averageRating: 4.2, totalReviews: 190 },
  { _id: '12', images: [ImageAssets.Woman.western3], brand: 'Brand H', name: 'Western Top', price: 899, originalPrice: 1299, discount: 31, averageRating: 3.7, totalReviews: 80 },
];

const NewLaunches = ({ navigation }) => {
  const theme = useTheme();

  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'New Launches' });
  };

  const renderItem = ({ item }) => (
    <Pressable style={[styles.productCard, { backgroundColor: theme.primary }]} onPress={() => navigation.navigate('ProductDetailScreen', { product: item })}>
      <Image source={item.images[0]} style={styles.productImage} />
      <View style={styles.newBadge}>
        <Text style={styles.newBadgeText}>NEW</Text>
      </View>
      <View style={styles.productInfo}>
        <Text style={[styles.brand, { color: theme.text }]}>{item.brand}</Text>
        <Text style={[styles.name, { color: theme.textMuted }]}>{item.name}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="New Launches / Just In" onViewAll={handleViewAll} />
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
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
  productCard: {
    width: cardWidth,
    marginRight: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: 250,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  newBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#00C853',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  productInfo: {
    padding: 10,
  },
  brand: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  name: {
    fontSize: 14,
    marginVertical: 2,
  },
});

export default NewLaunches;
