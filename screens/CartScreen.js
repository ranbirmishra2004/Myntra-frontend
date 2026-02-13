import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, Image, SectionList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';
import { API_URL } from '@env';

import ImageAssets from '../utils/imageAssets';

const OrderLogo = ImageAssets.appLogos.order;

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    marginTop: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    marginBottom: 20,
  },
  shopButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  shopButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContent: {
    padding: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    paddingHorizontal: 10,
  },
  itemCard: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 15,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  itemMeta: {
    fontSize: 14,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  itemQuantity: {
    fontSize: 16,
    marginHorizontal: 10,
  },
  itemActions: {
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  footer: {
    borderTopWidth: 1,
    paddingTop: 20,
    marginTop: 20,
    paddingHorizontal: 10,
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  checkoutButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkoutText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default function CartScreen({ navigation }) {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const [activeCartItems, setActiveCartItems] = useState([]);
  const [savedForLaterItems, setSavedForLaterItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false); // For item-specific actions

  useEffect(() => {
    // Re-fetch cart whenever the screen comes into focus
    const unsubscribe = navigation.addListener('focus', () => {
      fetchCart();
    });
    return unsubscribe;
  }, [navigation]);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        Alert.alert('Login Required', 'Please log in to view your cart.');
        navigation.navigate('Auth'); // Navigate to Auth stack
        return;
      }
      console.log('Token being sent for cart fetch:', token); // Debugging line
      const res = await axios.get(`${API_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setActiveCartItems(res.data.activeCartItems);
      setSavedForLaterItems(res.data.savedForLaterItems);
      setTotalAmount(res.data.totalAmount);
    } catch (err) {
      console.error('Error fetching cart:', err);
      Alert.alert('Error', 'Failed to load cart items. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const performCartAction = async (itemId, endpoint, successMessage, errorMessage) => {
    setActionLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.put(`${API_URL}/cart/${endpoint}/${itemId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setActiveCartItems(res.data.activeCartItems);
      setSavedForLaterItems(res.data.savedForLaterItems);
      setTotalAmount(res.data.totalAmount);
      // Alert.alert('Success', successMessage); // Optional: less intrusive feedback is often better
    } catch (err) {
      console.error(`Error ${errorMessage}:`, err);
      Alert.alert('Error', `Failed to ${errorMessage}. Please try again.`);
    } finally {
      setActionLoading(false);
    }
  };

  const removeItem = async (itemId) => {
    setActionLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.delete(`${API_URL}/cart/${itemId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setActiveCartItems(res.data.activeCartItems);
      setSavedForLaterItems(res.data.savedForLaterItems);
      setTotalAmount(res.data.totalAmount);
      // Alert.alert('Success', 'Item removed successfully.');
    } catch (err) {
      console.error('Error removing item:', err);
      Alert.alert('Error', 'Failed to remove item. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(itemId);
      return;
    }
    setActionLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.put(`${API_URL}/cart/${itemId}`, { quantity: newQuantity }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setActiveCartItems(res.data.activeCartItems);
      setSavedForLaterItems(res.data.savedForLaterItems);
      setTotalAmount(res.data.totalAmount);
    } catch (err) {
      console.error('Error updating quantity:', err);
      Alert.alert('Error', 'Failed to update quantity. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const renderCartItem = ({ item }) => (
    <View style={[styles.itemCard, { backgroundColor: theme.secondary }]}>
      <TouchableOpacity onPress={() => navigation.navigate('ProductDetailScreen', { product: item.product })}>
        <Image source={{ uri: item.product.image }} style={styles.itemImage} />
      </TouchableOpacity>
      <View style={styles.itemDetails}>
        <TouchableOpacity onPress={() => navigation.navigate('ProductDetailScreen', { product: item.product })}>
          <Text style={[styles.itemName, { color: theme.text }]}>{item.product.name}</Text>
          <Text style={[styles.itemMeta, { color: theme.text }]}>Size: {item.size}</Text>
        </TouchableOpacity>
        <View style={styles.quantityControl}>
          <TouchableOpacity onPress={() => updateQuantity(item._id, item.quantity - 1)} disabled={actionLoading}>
            <Ionicons name="remove-circle-outline" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.itemQuantity, { color: theme.text }]}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => updateQuantity(item._id, item.quantity + 1)} disabled={actionLoading}>
            <Ionicons name="add-circle-outline" size={24} color={theme.text} />
          </TouchableOpacity>
        </View>
        <Text style={[styles.itemPrice, { color: theme.accent }]}>₹{(item.product.price * item.quantity).toFixed(2)}</Text>
      </View>
      <View style={styles.itemActions}>
        <TouchableOpacity onPress={() => removeItem(item._id)} disabled={actionLoading}>
          <Ionicons name="trash-outline" size={24} color={theme.text} />
        </TouchableOpacity>
        {!item.savedForLater && (
          <TouchableOpacity onPress={() => performCartAction(item._id, 'save-for-later', 'Item saved for later.', 'saving item')} disabled={actionLoading}>
            <Ionicons name="bookmark-outline" size={24} color={theme.text} />
          </TouchableOpacity>
        )}
        {item.savedForLater && (
          <TouchableOpacity onPress={() => performCartAction(item._id, 'move-to-cart', 'Item moved to cart.', 'moving item to cart')} disabled={actionLoading}>
            <Ionicons name="cart-outline" size={24} color={theme.text} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.primary }]}>
        <ActivityIndicator size="large" color={theme.accent} />
        <Text style={[styles.loadingText, { color: theme.text }]}>Loading cart...</Text>
      </View>
    );
  }

    const sections = [];
    if (activeCartItems.length > 0) {
      sections.push({ title: `My Shopping Bag (${activeCartItems.length})`, data: activeCartItems, isSavedSection: false });
    }
    if (savedForLaterItems.length > 0) {
      sections.push({ title: `Saved For Later (${savedForLaterItems.length})`, data: savedForLaterItems, isSavedSection: true });
    }

    return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <View style={[styles.header, { borderBottomColor: theme.secondary }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Image source={OrderLogo} style={{ width: 30, height: 20, resizeMode: 'contain' }} />
        <View style={{ width: 24 }} />
      </View>

      {sections.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: theme.text }]}>Your cart is empty</Text>
          <TouchableOpacity style={[styles.shopButton, { backgroundColor: theme.accent }]} onPress={() => navigation.navigate('HomeTab', { screen: 'Home' })}>
            <Text style={[styles.shopButtonText, { color: theme.primary }]}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item._id}
          renderItem={renderCartItem}
          renderSectionHeader={({ section: { title } }) => (
            <Text style={[styles.sectionTitle, { color: theme.text }]}>{title}</Text>
          )}
          contentContainerStyle={styles.listContent}
          ListFooterComponent={() => (
            <>
              {activeCartItems.length > 0 && (
                <View style={[styles.footer, { borderTopColor: theme.secondary }]}>
                  <Text style={[styles.total, { color: theme.text }]}>Total: <Text style={{ color: theme.accent }}>₹{totalAmount.toFixed(2)}</Text></Text>
                  <TouchableOpacity
                    style={[styles.checkoutButton, { backgroundColor: theme.accent }]}
                    onPress={() => navigation.navigate('Checkout', { cart: activeCartItems, totalAmount })}
                  >
                    <Text style={[styles.checkoutText, { color: theme.primary }]}>Proceed to Checkout</Text>
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}
        />
      )}
    </View>
  );
}