import React from 'react';
import { View, Text, StyleSheet, Image, FlatList, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const sponsoredProducts = [
  {
    _id: '1',
    images: [ImageAssets.MensWear.mensK_2_3],
    brand: 'Roadster',
    name: 'Men Pure Cotton T-shirt',
    price: 399,
    discount: 10,
    averageRating: 4.0, totalReviews: 120,
  },
  {
    _id: '2',
    images: [ImageAssets.WomensWear.womensK_2],
    brand: 'HRX by Hrithik Roshan',
    name: 'Men Printed T-shirt',
    price: 599,
    discount: 20,
    averageRating: 4.5, totalReviews: 200,
  },
  {
    _id: '3',
    images: [ImageAssets.ProductsImages.product9],
    brand: 'Roadster',
    name: 'Men Pure Cotton T-shirt',
    price: 399,
    discount: 10,
    averageRating: 3.9, totalReviews: 80,
  },
  {
    _id: '4',
    images: [ImageAssets.KidsWear.kidsK_3_1],
    brand: 'Puma',
    name: 'Kids Graphic Tee',
    price: 299,
    discount: 15,
    averageRating: 4.2, totalReviews: 150,
  },
  {
    _id: '5',
    images: [ImageAssets.NewArrivals.newArr9],
    brand: 'FreshFinds',
    name: 'New Season Backpack',
    price: 799,
    discount: 5,
    averageRating: 4.7, totalReviews: 300,
  },
];

const SponsoredProducts = ({ navigation }) => {
  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'Sponsored Products' });
  };

  const renderItem = ({ item }) => (
    <Pressable style={styles.card} onPress={() => navigation.navigate('ProductDetailScreen', { product: item })}>
      <Image source={item.images[0]} style={styles.productImage} />
      <View style={styles.wishlistIcon}>
        <Ionicons name="heart-outline" size={20} color="gray" />
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.brand}>{item.brand}</Text>
        <Text style={styles.title}>{item.name}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{item.price}</Text>
          <Text style={styles.discount}>{item.discount}% OFF</Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <SectionHeader title="Sponsored Products" onViewAll={handleViewAll} />
      <FlatList
        data={sponsoredProducts}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 0,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  card: {
    width: 150,
    marginRight: 10,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  wishlistIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 5,
  },
  productInfo: {
    padding: 10,
  },
  brand: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 12,
    color: 'gray',
    marginVertical: 5,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 5,
  },
  discount: {
    fontSize: 12,
    color: 'green',
  },
});

export default SponsoredProducts;