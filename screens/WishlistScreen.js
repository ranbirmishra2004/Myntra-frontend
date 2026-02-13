import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, Image, Alert, ActivityIndicator, Dimensions, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';

import { API_URL } from '@env';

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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: theme.textSecondary,
    marginTop: 10,
    textAlign: 'center',
  },
  productList: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 20,
  },
  productCard: {
    width: productCardWidth,
    backgroundColor: theme.card,
    borderRadius: 8,
    marginBottom: 15,
    marginHorizontal: 7.5, // Half of the desired gap between cards
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  removeIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 15,
    padding: 5,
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
  productPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  moveToBagButton: {
    backgroundColor: theme.accent,
    paddingVertical: 8,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  moveToBagButtonText: {
    color: theme.buttonText,
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default function WishlistScreen({ navigation }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dummy data for development/empty API response
  const dummyProducts = [
    {
      _id: 'prod1',
      name: 'Women Casual Denim Jacket',
      price: 1899,
      originalPrice: 3799,
      images: ['https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/17006898/2022/2/4/a73c1d42-2d88-466d-961a-e75c58971f111643977320025-HRX-by-Hrithik-Roshan-Men-Blue-Printed-Slim-Fit-T-shirt-521-1.jpg'],
    },
    {
      _id: 'prod2',
      name: 'Men Slim Fit Chinos',
      price: 999,
      originalPrice: 1999,
      images: ['https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/17007206/2022/2/4/3e3f7f2b-8a8b-4b1c-9b1d-8e8e8e8e8e8e1643977465987-HERENOW-Women-Printed-A-Line-Dress-871-1.jpg'],
    },
    {
      _id: 'prod3',
      name: 'Stylish Handbag for Women',
      price: 1250,
      originalPrice: 2500,
      images: ['https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/17007312/2022/2/4/4b4b4b4b-4b4b-4b4b-4b4b-4b4b4b4b4b4b1643977598806-Campus-Unisex-Sports-Shoes-902-1.jpg'],
    },
    {
      _id: 'prod4',
      name: 'Kids Cartoon Print T-Shirt',
      price: 349,
      originalPrice: 699,
      images: ['https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/17007380/2022/2/4/5c5c5c5c-5c5c-5c5c-5c5c-5c5c5c5c5c5c1643977674258-Roadster-Casual-Backpack-985-1.jpg'],
    },
  ];

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      // For demonstration, use dummy data if API_URL is not set or fetch fails
      if (!API_URL || !token) {
        console.log("API_URL or token not available, using dummy wishlist data.");
        setWishlistProducts(dummyProducts);
        return;
      }

      const res = await axios.get(`${API_URL}/wishlist`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setWishlistProducts(res.data.products);
    } catch (err) {
      console.log('Error fetching wishlist, falling back to dummy data:', err);
      setWishlistProducts(dummyProducts); // Fallback to dummy data on error
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (!API_URL || !token) {
        // Simulate removal for dummy data
        setWishlistProducts(prev => prev.filter(item => item._id !== productId));
        Alert.alert('Removed', 'Item removed from your wishlist!');
        return;
      }

      await axios.delete(`${API_URL}/wishlist/${productId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchWishlist(); // Refresh wishlist
      Alert.alert('Removed', 'Item removed from your wishlist!');
    } catch (err) {
      Alert.alert('Error', 'Failed to remove from wishlist');
    }
  };

  const moveToBag = async (product) => {
    // Implement move to bag logic
    Alert.alert('Move to Bag', `${product.name} moved to your shopping bag!`);
    // After moving, you'd typically remove it from wishlist
    removeFromWishlist(product._id);
  };

  const renderProduct = ({ item }) => (
    <Pressable
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetailScreen', { productId: item._id })}
    >
      <Image source={{ uri: item.images[0] || 'https://via.placeholder.com/150' }} style={styles.productImage} />
      <TouchableOpacity style={styles.removeIcon} onPress={() => removeFromWishlist(item._id)}>
        <Ionicons name="close-circle" size={24} color="white" />
      </TouchableOpacity>

      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
        <View style={styles.productPriceRow}>
          <Text style={styles.productPrice}>₹{item.price}</Text>
          {item.originalPrice && (
            <>
              <Text style={styles.productOriginalPrice}>₹{item.originalPrice}</Text>
              <Text style={styles.productDiscount}>
                {((1 - item.price / item.originalPrice) * 100).toFixed(0)}% OFF
              </Text>
            </>
          )}
        </View>
        <TouchableOpacity style={styles.moveToBagButton} onPress={() => moveToBag(item)}>
          <Text style={styles.moveToBagButtonText}>MOVE TO BAG</Text>
        </TouchableOpacity>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Wishlist</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.accent} />
        </View>
      ) : (
        wishlistProducts.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="heart-outline" size={80} color={theme.textSecondary} />
            <Text style={styles.emptyText}>Your wishlist is empty.</Text>
            <Text style={styles.emptyText}>Add items you love to save them for later!</Text>
            <TouchableOpacity style={styles.moveToBagButton} onPress={() => navigation.navigate('HomeTab')}>
              <Text style={styles.moveToBagButtonText}>START SHOPPING</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={wishlistProducts}
            renderItem={renderProduct}
            keyExtractor={(item) => item._id}
            numColumns={2}
            contentContainerStyle={styles.productList}
          />
        )
      )}
    </View>
  );
}