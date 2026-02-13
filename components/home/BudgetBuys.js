import React from 'react';
import { View, Text, StyleSheet, Image, FlatList } from 'react-native';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const budgetBuys = [
  {
    id: '1',
    image: ImageAssets.MensWear.mens2_2,
    price: '₹399',
    tag: 'Under ₹999',
  },
  {
    id: '2',
    image: ImageAssets.WomensWear.womens1_3,
    price: '₹599',
    tag: 'Under ₹999',
  },
  {
    id: '3',
    image: ImageAssets.KidsWear.kidsK_10_1,
    price: '₹799',
    tag: 'Under ₹999',
  },
  {
    id: '4',
    image: ImageAssets.ProductsImages.product1,
    price: '₹499',
    tag: 'Under ₹999',
  },
  {
    id: '5',
    image: ImageAssets.MensWear.mens3_2,
    price: '₹699',
    tag: 'Under ₹999',
  },
];

const BudgetBuys = ({ navigation }) => {
  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'Budget Buys - Under ₹999' });
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.tagContainer}>
        <Text style={styles.tagText}>{item.tag}</Text>
      </View>
      <Text style={styles.price}>{item.price}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <SectionHeader title="Budget Buys - Under ₹999" onViewAll={handleViewAll} />
      <FlatList
        data={budgetBuys}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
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
    color: '#E63946',
  },
  card: {
    width: 150,
    marginRight: 10,
    borderRadius: 10,
    backgroundColor: '#F1FAEE',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    alignItems: 'center',
    paddingBottom: 10,
  },
  image: {
    width: '100%',
    height: 180,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  tagContainer: {
    backgroundColor: '#FFC300',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginTop: -15,
  },
  tagText: {
    fontWeight: 'bold',
    color: '#333',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
});

export default BudgetBuys;