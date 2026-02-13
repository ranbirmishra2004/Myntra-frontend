import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, Image, Pressable, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../../src/hooks/useTheme'; // Adjust path as necessary

const { width: screenWidth } = Dimensions.get('window');

const RecentlyViewed = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      paddingVertical: 10,
      backgroundColor: theme.primary,
  },
    title: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.text,
      marginLeft: 15,
      marginBottom: 10,
    },
    productCard: {
      width: screenWidth * 0.35, // Approx 3 items per row with some padding
      marginHorizontal: 8,
      backgroundColor: theme.secondary,
      borderRadius: 8,
      overflow: 'hidden',
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.22,
      shadowRadius: 2.22,
    },
    productImage: {
      width: '100%',
      height: 120,
    },
    productInfo: {
      padding: 8,
    },
    productBrand: {
      fontSize: 12,
      color: '#555',
      marginBottom: 2,
    },
    productName: {
      fontSize: 13,
      fontWeight: '500',
      marginBottom: 2,
    },
    productPrice: {
      fontSize: 14,
      fontWeight: 'bold',
      color: theme.text,
    },
  });

  const fetchRecentlyViewed = useCallback(async () => {
    setLoading(true);
    try {
      const recentlyViewedItems = await AsyncStorage.getItem('@recently_viewed');
      setProducts(recentlyViewedItems ? JSON.parse(recentlyViewedItems) : []);
    } catch (error) {
      console.error('Failed to fetch recently viewed products:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchRecentlyViewed();
      return () => {
        // Optional cleanup
      };
    }, [fetchRecentlyViewed])
  );

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.primary }]}>
        <ActivityIndicator size="small" color={theme.text} />
      </View>
    );
  }

  // If there are no products and not loading, don't render anything
  if (products.length === 0) {
    return null;
  }

  const renderProductItem = ({ item }) => (
    <Pressable
      style={styles.productCard}
      onPress={() => navigation.push('ProductDetailScreen', { product: item })}
    >
      <Image
        source={typeof item.images?.[0] === 'string' ? { uri: item.images[0] } : item.images?.[0] || require('../../assets/icon.png')}
        style={styles.productImage}
        resizeMode="cover"
      />
      <View style={styles.productInfo}>
        <Text style={[styles.productBrand, { color: theme.text }]} numberOfLines={1}>{item.brand}</Text>
        <Text style={[styles.productName, { color: theme.text }]} numberOfLines={2}>{item.name}</Text>
        <Text style={[styles.productPrice, { color: theme.text }]}>₹{item.price?.toFixed(2)}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>RECENTLY VIEWED</Text>
      <FlatList
        data={products}
        renderItem={renderProductItem}
        keyExtractor={(item) => item._id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 7 }}
      />
    </View>
  );
};

export default RecentlyViewed;
