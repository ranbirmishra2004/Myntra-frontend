import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';

const { width } = Dimensions.get('window');
const productCardWidth = (width - 45) / 2; // 15px margin * 2 (left/right) + 15px gap in between

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: theme.primary,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
    marginLeft: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 10,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  productCard: {
    width: productCardWidth,
    backgroundColor: theme.card,
    borderRadius: 8,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  productImage: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    resizeMode: 'cover',
  },
  productInfo: {
    padding: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 16,
    color: theme.text,
    fontWeight: 'bold',
  },
  productOriginalPrice: {
    fontSize: 12,
    color: theme.textSecondary,
    textDecorationLine: 'line-through',
    marginLeft: 5,
  },
  productDiscount: {
    fontSize: 12,
    color: 'green',
    fontWeight: 'bold',
    marginLeft: 5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  addToCartButton: {
    backgroundColor: theme.accent,
    paddingVertical: 8,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  addToCartButtonText: {
    color: theme.buttonText,
    fontWeight: 'bold',
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: 200,
  },
  emptyText: {
    fontSize: 18,
    color: theme.textSecondary,
    marginTop: 10,
    textAlign: 'center',
  },
});

const MyntraSuggestsScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const dummySuggestions = [
    {
      id: '1',
      name: 'Men Regular Fit Casual Shirt',
      image: 'https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/17006898/2022/2/4/a73c1d42-2d88-466d-961a-e75c58971f111643977320025-HRX-by-Hrithik-Roshan-Men-Blue-Printed-Slim-Fit-T-shirt-521-1.jpg',
      price: '₹799',
      originalPrice: '₹1599',
      discount: '50% OFF',
    },
    {
      id: '2',
      name: 'Women Floral Print A-Line Dress',
      image: 'https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/17007206/2022/2/4/3e3f7f2b-8a8b-4b1c-9b1d-8e8e8e8e8e8e1643977465987-HERENOW-Women-Printed-A-Line-Dress-871-1.jpg',
      price: '₹1299',
      originalPrice: '₹2599',
      discount: '50% OFF',
    },
    {
      id: '3',
      name: 'Unisex Sports Shoes',
      image: 'https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/17007312/2022/2/4/4b4b4b4b-4b4b-4b4b-4b4b-4b4b4b4b4b4b1643977598806-Campus-Unisex-Sports-Shoes-902-1.jpg',
      price: '₹1999',
      originalPrice: '₹3999',
      discount: '50% OFF',
    },
    {
      id: '4',
      name: 'Casual Backpack for Men & Women',
      image: 'https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/17007380/2022/2/4/5c5c5c5c-5c5c-5c5c-5c5c-5c5c5c5c5c5c1643977674258-Roadster-Casual-Backpack-985-1.jpg',
      price: '₹899',
      originalPrice: '₹1799',
      discount: '50% OFF',
    },
  ];

  const renderProductCard = (product) => (
    <TouchableOpacity
      key={product.id}
      style={styles.productCard}
      onPress={() => alert(`View ${product.name}`)}
    >
      <Image source={{ uri: product.image }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.productPrice}>{product.price}</Text>
          <Text style={styles.productOriginalPrice}>{product.originalPrice}</Text>
          <Text style={styles.productDiscount}>{product.discount}</Text>
        </View>
        <TouchableOpacity style={styles.addToCartButton} onPress={() => alert(`Added ${product.name} to cart!`)}>
          <Text style={styles.addToCartButtonText}>ADD TO CART</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Myntra Suggests</Text>
      </View>
      <ScrollView>
        <Text style={styles.sectionTitle}>Recommendations For You</Text>
        {dummySuggestions.length > 0 ? (
          <View style={styles.productGrid}>
            {dummySuggestions.map(renderProductCard)}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="bulb-outline" size={80} color={theme.textSecondary} />
            <Text style={styles.emptyText}>No recommendations at the moment.</Text>
            <Text style={styles.emptyText}>Explore more products to get personalized suggestions!</Text>
          </View>
        )}

        {/* You could add more sections here like "Trending Products", "New Arrivals" */}
        <Text style={styles.sectionTitle}>Trending Now</Text>
        {dummySuggestions.length > 0 ? (
          <View style={styles.productGrid}>
            {dummySuggestions.slice(0, 2).map(renderProductCard)}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="trending-up-outline" size={80} color={theme.textSecondary} />
            <Text style={styles.emptyText}>No trending products currently.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default MyntraSuggestsScreen;