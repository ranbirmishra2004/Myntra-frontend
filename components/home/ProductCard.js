import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';

const ProductCard = ({ product, onPress }) => {
  const theme = useTheme();
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Fallback for image source
  const imageSource = product.images && product.images.length > 0
    ? { uri: product.images[0] }
    : (product.image ? { uri: product.image } : require('../../assets/icon.png')); // Placeholder

  return (
    <Pressable onPress={() => onPress(product)} style={[styles.container, { backgroundColor: theme.primary, borderColor: theme.secondary }]}>
      <Image source={imageSource} style={styles.productImage} resizeMode="contain" />
      <View style={styles.detailsContainer}>
        <Text style={[styles.brand, { color: theme.text }]} numberOfLines={1}>{product.brand}</Text>
        <Text style={[styles.name, { color: theme.text }]} numberOfLines={2}>{product.name}</Text>

        <View style={styles.priceContainer}>
          <Text style={[styles.price, { color: theme.text }]}>₹{typeof product.price === 'number' ? product.price.toFixed(2) : product.price}</Text>
          {product.originalPrice && typeof product.originalPrice === 'number' && product.originalPrice > 0 && (
            <Text style={[styles.originalPrice, { color: theme.text }]}>₹{product.originalPrice.toFixed(2)}</Text>
          )}
          {product.discount && product.discount > 0 && (
            <Text style={[styles.discount, { color: theme.accent }]}>{product.discount}% OFF</Text>
          )}
        </View>
      </View>
      <Pressable style={styles.wishlistButton} onPress={() => setIsWishlisted(!isWishlisted)}>
        <Feather name={isWishlisted ? 'heart' : 'heart'} size={20} color={isWishlisted ? theme.accent : theme.text} />
      </Pressable>
      <Pressable style={[styles.addButton, { backgroundColor: theme.accent }]}>
        <Text style={[styles.addButtonText, { color: theme.primary }]}>ADD TO BAG</Text>
      </Pressable>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 160, // Fixed width for horizontal FlatList
    marginRight: 10, // Add margin between cards
    // marginBottom: 10, // Removed, spacing should be handled by FlatList contentContainerStyle or parent
    borderRadius: 4,
    overflow: 'hidden',
    borderWidth: 1,
  },
  productImage: {
    width: '100%',
    height: 160, // Adjusted height to match new width for square aspect
  },
  detailsContainer: {
    padding: 8,
  },
  brand: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 14,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
    marginRight: 8,
    opacity: 0.7,
  },
  discount: {
    fontSize: 14,
  },
  ratingsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
    marginRight: 8,
    backgroundColor: '#1c8b3d',
  },
  ratingTextValue: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    marginRight: 2,
  },
  totalRatingsReviews: {
    fontSize: 12,
  },
  wishlistButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 15,
    padding: 5,
  },
  addButton: {
    padding: 10,
    alignItems: 'center',
  },
  addButtonText: {
    fontWeight: 'bold',
  },
});

export default ProductCard;