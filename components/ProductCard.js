import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ProductCard = ({ product, onPress, onWishlistToggle }) => {
  return (
    <Pressable style={styles.card} onPress={() => onPress(product)}>
      <Image source={{ uri: product.image }} style={styles.productImage} />
      <Pressable style={styles.wishlistIcon} onPress={() => onWishlistToggle(product._id)}>
        <Ionicons
          name={product.isWishlisted ? 'heart' : 'heart-outline'}
          size={20}
          color={product.isWishlisted ? '#ff3f6c' : 'gray'}
        />
      </Pressable>
      <View style={styles.productInfo}>
        <Text style={styles.brandName}>{product.brand}</Text>
        <Text style={styles.productDescription} numberOfLines={2}>
          {product.description}
        </Text>
        <View style={styles.priceContainer}>
          <Text style={styles.discountedPrice}>₹{product.discountedPrice}</Text>
          <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
          <Text style={styles.discountPercentage}>{product.discountPercentage}% OFF</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 180,
    margin: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  wishlistIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 5,
  },
  productInfo: {
    padding: 10,
  },
  brandName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 12,
    color: 'gray',
    marginBottom: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  discountedPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 5,
  },
  originalPrice: {
    fontSize: 12,
    color: 'gray',
    textDecorationLine: 'line-through',
    marginRight: 5,
  },
  discountPercentage: {
    fontSize: 12,
    color: '#ff3f6c',
    fontWeight: 'bold',
  },
});

export default ProductCard;