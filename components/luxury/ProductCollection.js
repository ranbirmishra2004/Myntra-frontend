import React from 'react';
import { View, Text, StyleSheet, Pressable, Image, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const ProductCollection = ({ navigation }) => {
  return (
    <View style={styles.productGrid}>
      {[
        { _id: 'lux-1', images: [ImageAssets.Products.p5], brand: 'Brand X', name: 'Luxury Item 1', price: 15000 },
        { _id: 'lux-2', images: [ImageAssets.Products.p6], brand: 'Brand Y', name: 'Luxury Item 2', price: 25000 },
        { _id: 'lux-3', images: [ImageAssets.Products.p7], brand: 'Brand Z', name: 'Luxury Item 3', price: 18500 },
        { _id: 'lux-4', images: [ImageAssets.Products.p8], brand: 'Brand A', name: 'Luxury Item 4', price: 32000 },
      ].map((product, index) => (
        <Pressable key={index} style={styles.productCard} onPress={() => navigation.navigate('ProductDetailScreen', { product: { ...product, isLuxury: true } })}>
          <Image source={product.images[0]} style={styles.productImage} />
          <Text style={styles.productBrand}>{product.brand}</Text>
          <Text style={styles.productPrice}>₹{product.price}</Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 15,
  },
  productCard: {
    width: (width - 40) / 2,
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  productImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  productBrand: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    marginTop: 10,
  },
  productPrice: {
    fontSize: 14,
    color: '#666',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
});

export default ProductCollection;