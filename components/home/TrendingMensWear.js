import React from 'react';
import { View, Text, StyleSheet, Image, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const trendingMensWear = [
  {
    id: '1',
    image: ImageAssets.MensWear.mens1,
    brand: 'WROGN',
    title: 'Men Slim Fit Casual Shirt',
    price: '₹1,199',
    discount: '40% OFF',
    rating: 4.3,
  },
  {
    id: '2',
    image: ImageAssets.MensWear.mens2,
    brand: 'H&M',
    title: 'Men Solid Padded Jacket',
    price: '₹2,999',
    discount: '15% OFF',
    rating: 4.5,
  },
  {
    id: '3',
    image: ImageAssets.MensWear.mens3,
    brand: 'Roadster',
    title: 'Men Washed Denim Jacket',
    price: '₹1,499',
    discount: '50% OFF',
    rating: 4.1,
  },
  {
    id: '4',
    image: ImageAssets.MensWear.mens4,
    brand: 'U.S. Polo Assn.',
    title: 'Men Solid Pullover',
    price: '₹1,799',
    discount: '25% OFF',
    rating: 4.4,
  },
  {
    id: '5',
    image: ImageAssets.MensWear.mens5,
    brand: 'Jack & Jones',
    title: 'Men Printed T-shirt',
    price: '₹899',
    discount: '30% OFF',
    rating: 4.2,
  },
];

const TrendingMensWear = ({ navigation }) => {
  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'Trending Mens Wear' });
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.wishlistIcon}>
        <Ionicons name="heart-outline" size={20} color="gray" />
      </View>
      <View style={styles.rating}>
        <Text style={styles.ratingText}>{item.rating}</Text>
        <Ionicons name="star" size={12} color="#FFD700" />
      </View>
      <View style={styles.info}>
        <Text style={styles.brand}>{item.brand}</Text>
        <Text style={styles.titleText}>{item.title}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{item.price}</Text>
          <Text style={styles.discount}>{item.discount}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <SectionHeader title="Trending Mens Wear" onViewAll={handleViewAll} />
      <FlatList
        data={trendingMensWear}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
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
  sectionTitle: {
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
  wishlistIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 5,
  },
  rating: {
    position: 'absolute',
    top: 10,
    left: 10,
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
  titleText: {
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
    color: '#ff905a',
    fontWeight: 'bold',
  },
});

export default TrendingMensWear;