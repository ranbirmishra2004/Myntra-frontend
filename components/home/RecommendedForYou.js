import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable, Dimensions } from 'react-native';
import { Feather, FontAwesome } from '@expo/vector-icons';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

import ImageAssets from '../../utils/imageAssets';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = screenWidth / 2.2;

const products = [
  { _id: '1', images: [ImageAssets.Man.tshirts5], brand: 'Brand A', name: 'Cool T-Shirt', price: 799, averageRating: 4.5, totalReviews: 120, discount: 20 },
  { _id: '2', images: [ImageAssets.Accessories.shoes4], brand: 'Brand B', name: 'Stylish Shoes', price: 1499, averageRating: 4.2, totalReviews: 80, discount: 30 },
  { _id: '3', images: [ImageAssets.Bags.bag4], brand: 'Brand C', name: 'Awesome Bag', price: 2499, averageRating: 4.8, totalReviews: 250, discount: 10 },
  { _id: '4', images: [ImageAssets.Jewelry.jewllery5], brand: 'Brand D', name: 'Elegant Watch', price: 4999, averageRating: 4.9, totalReviews: 400, discount: 0 },
  { _id: '5', images: [ImageAssets.Man.pants5], brand: 'Brand E', name: 'Comfy Pants', price: 1299, averageRating: 4.6, totalReviews: 150, discount: 15 },
  { _id: '6', images: [ImageAssets.Accessories.sunglasses3], brand: 'Brand F', name: 'Cool Sunglasses', price: 899, averageRating: 4.7, totalReviews: 200, discount: 0 },
  { _id: '7', images: [ImageAssets.Woman.classicOversizedSweatshirt1], brand: 'Brand G', name: 'Oversized Sweatshirt', price: 1599, averageRating: 4.3, totalReviews: 90, discount: 25 },
  { _id: '8', images: [ImageAssets.Woman.jeans1], brand: 'Brand H', name: 'Trendy Jeans', price: 1899, averageRating: 4.4, totalReviews: 110, discount: 20 },
  { _id: '9', images: [ImageAssets.Man.shirts1], brand: 'Brand I', name: 'Casual Shirt', price: 1199, averageRating: 4.6, totalReviews: 180, discount: 10 },
  { _id: '10', images: [ImageAssets.Woman.kurti1], brand: 'Brand J', name: 'Ethnic Kurti', price: 999, averageRating: 4.7, totalReviews: 220, discount: 15 },
  { _id: '11', images: [ImageAssets.Accessories.caps1], brand: 'Brand K', name: 'Baseball Cap', price: 499, averageRating: 4.3, totalReviews: 70, discount: 0 },
  { _id: '12', images: [ImageAssets.Bags.bag8], brand: 'Brand L', name: 'Leather Backpack', price: 3499, averageRating: 4.8, totalReviews: 300, discount: 5 },
  { _id: '13', images: [ImageAssets.Jewelry.AdjustableBowlineNecklace], brand: 'Brand M', name: 'Silver Necklace', price: 1999, averageRating: 4.9, totalReviews: 450, discount: 0 },
  { _id: '14', images: [ImageAssets.Man.shorts1], brand: 'Brand N', name: 'Denim Shorts', price: 899, averageRating: 4.2, totalReviews: 130, discount: 20 },
  { _id: '15', images: [ImageAssets.Woman.heels1], brand: 'Brand O', name: 'High Heels', price: 2999, averageRating: 4.7, totalReviews: 280, discount: 10 },
  { _id: '16', images: [ImageAssets.Accessories.shoes1], brand: 'Brand P', name: 'Running Shoes', price: 1799, averageRating: 4.5, totalReviews: 190, discount: 0 },
];

const RecommendedForYou = ({ navigation }) => {
  const theme = useTheme();

  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'Recommended For You' });
  };

  const renderItem = ({ item }) => (
    <Pressable style={[styles.productCard, { backgroundColor: theme.secondary }]} onPress={() => navigation.navigate('ProductDetailScreen', { product: item })}>
      <Image source={item.images[0]} style={styles.productImage} />
      <Pressable style={styles.wishlistIcon}>
        <Feather name="heart" size={20} color={theme.text} />
      </Pressable>
      {item.discount > 0 && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{item.discount}% OFF</Text>
        </View>
      )}
      <View style={styles.productInfo}>
        <Text style={[styles.brand, { color: theme.text }]}>{item.brand}</Text>
        <Text style={[styles.name, { color: theme.textMuted }]}>{item.name}</Text>
        <Text style={[styles.price, { color: theme.text }]}>₹{item.price}</Text>
        <View style={styles.ratingContainer}>
          <FontAwesome name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.averageRating}</Text>
          <Text style={styles.reviewCount}>({item.totalReviews})</Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="Recommended For You" onViewAll={handleViewAll} />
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
  wishlistIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: 5,
    borderRadius: 15,
  },
  discountBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#ff3f6c',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 15,
  },
  discountText: {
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
  price: {
    fontWeight: 'bold',
    fontSize: 14,
    marginTop: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  ratingText: {
    marginLeft: 5,
    fontSize: 12,
  },
  reviewCount: {
    marginLeft: 5,
    fontSize: 12,
    color: '#888',
  },
});

export default RecommendedForYou;
