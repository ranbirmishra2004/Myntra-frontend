import React from 'react';
import { View, Text, StyleSheet, Image, FlatList, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const bestSellingItems = [
  {
    _id: '1',
    images: [ImageAssets.MensWear.mens18_1],
    brand: 'Roadster',
    price: 399,
    discount: 10,
    averageRating: 4.5, totalReviews: 190,
  },
  {
    _id: '2',
    images: [ImageAssets.WomensWear.womens15_2_jpg],
    brand: 'HRX by Hrithik Roshan',
    price: 599,
    discount: 20,
    averageRating: 4.2, totalReviews: 150,
  },
  {
    _id: '3',
    images: [ImageAssets.ProductsImages.product7],
    brand: 'KALINI',
    price: 999,
    discount: 50,
    averageRating: 4.8, totalReviews: 280,
  },
  {
    _id: '4',
    images: [ImageAssets.NewArrivals.newArr6],
    brand: 'Tokyo Talkies',
    price: 799,
    discount: 30,
    averageRating: 4.0, totalReviews: 110,
  },
  {
    _id: '5',
    images: [ImageAssets.MensWear.mens20_1],
    brand: 'Puma',
    price: 899,
    discount: 25,
    averageRating: 4.3, totalReviews: 160,
  },
  {
    _id: '6',
    images: [ImageAssets.KidsWear.kidsK_10_2],
    brand: 'Allen Solly Junior',
    price: 499,
    discount: 15,
    averageRating: 4.0, totalReviews: 90,
  },
];

const BestSellingStyles = ({ navigation }) => {
  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'Best Selling Styles' });
  };

  const handleProductPress = (product) => {
    navigation.navigate('ProductDetailScreen', { product });
  };

  const renderItem = ({ item }) => (
    <Pressable style={styles.card} onPress={() => handleProductPress(item)}>
      <Image source={item.images[0]} style={styles.image} />
      <View style={styles.rating}>
        <Text style={styles.ratingText}>{item.averageRating}</Text>
        <Ionicons name="star" size={12} color="#FFD700" />
      </View>
      <View style={styles.info}>
        <Text style={styles.brand}>{item.brand}</Text>
        <Text style={styles.price}>₹{item.price}</Text>
        <Text style={styles.discount}>{item.discount}% OFF</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <SectionHeader title="Best Selling Styles" onViewAll={handleViewAll} />
      <FlatList
        data={bestSellingItems}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        numColumns={2}
        columnWrapperStyle={styles.row}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  row: {
    justifyContent: 'space-between',
    marginHorizontal: 0,
  },
  card: {
    width: '48%',
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 220,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  rating: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 5,
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    marginRight: 3,
  },
  info: {
    padding: 10,
  },
  brand: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 14,
    color: '#333',
  },
  discount: {
    fontSize: 12,
    color: '#ff905a',
    fontWeight: 'bold',
  },
});

export default BestSellingStyles;
