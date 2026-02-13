import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = 'http://10.0.2.2:5000/api';

export default function OrderTrackingScreen({ route, navigation }) {
  const { orderId } = route.params;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderDetails();
  }, []);

  const fetchOrderDetails = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.get(`${API_URL}/orders/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrder(res.data);
    } catch (err) {
      console.log('Error fetching order details:', err);
      Alert.alert('Error', 'Failed to load order details');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'pending': return '#ffa500';
      case 'confirmed': return '#4169e1';
      case 'shipped': return '#9370db';
      case 'delivered': return '#32cd32';
      case 'cancelled': return '#dc143c';
      default: return '#666';
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'pending': return '⏳';
      case 'confirmed': return '✅';
      case 'shipped': return '🚚';
      case 'delivered': return '📦';
      case 'cancelled': return '❌';
      default: return '📋';
    }
  };

  const cancelOrder = async () => {
    Alert.alert(
      'Cancel Order',
      'Are you sure you want to cancel this order?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: async () => {
            try {
              const token = await AsyncStorage.getItem('token');
              await axios.put(`${API_URL}/orders/${orderId}/cancel`, {}, {
                headers: { Authorization: `Bearer ${token}` }
              });
              Alert.alert('Success', 'Order cancelled successfully');
              fetchOrderDetails(); // Refresh order details
            } catch (err) {
              console.log('Error cancelling order:', err);
              Alert.alert('Error', 'Failed to cancel order');
            }
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading order details...</Text>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Order not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Order Tracking</Text>

      <View style={styles.orderInfo}>
        <Text style={styles.orderId}>Order #{order._id.slice(-8)}</Text>
        <Text style={styles.orderDate}>Placed on: {new Date(order.createdAt).toLocaleDateString()}</Text>
        <Text style={styles.orderTotal}>Total: ₹{order.total}</Text>
      </View>

      <View style={styles.statusSection}>
        <Text style={styles.sectionTitle}>Order Status</Text>
        <View style={[styles.statusContainer, { borderColor: getStatusColor(order.status) }]}>
          <Text style={styles.statusIcon}>{getStatusIcon(order.status)}</Text>
          <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
            {order.status.toUpperCase()}
          </Text>
        </View>
        {order.trackingNumber && (
          <Text style={styles.trackingNumber}>Tracking Number: {order.trackingNumber}</Text>
        )}
        {order.estimatedDelivery && (
          <Text style={styles.estimatedDelivery}>
            Estimated Delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}
          </Text>
        )}
      </View>

      <View style={styles.itemsSection}>
        <Text style={styles.sectionTitle}>Order Items</Text>
        {order.items.map((item, index) => (
          <View key={index} style={styles.itemCard}>
            <Text style={styles.itemName}>{item.product.name}</Text>
            <Text style={styles.itemDetails}>Size: {item.size} | Quantity: {item.quantity}</Text>
            <Text style={styles.itemPrice}>₹{item.product.price}</Text>
          </View>
        ))}
      </View>

      {order.address && (
        <View style={styles.addressSection}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <View style={styles.addressCard}>
            <Text style={styles.addressType}>{order.address.type}</Text>
            <Text style={styles.addressText}>{order.address.street}</Text>
            <Text style={styles.addressText}>{order.address.city}, {order.address.state} {order.address.pincode}</Text>
            <Text style={styles.phoneText}>Phone: {order.address.phone}</Text>
          </View>
        </View>
      )}

      {order.status.toLowerCase() === 'pending' && (
        <TouchableOpacity style={styles.cancelButton} onPress={cancelOrder}>
          <Text style={styles.cancelButtonText}>Cancel Order</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { fontSize: 16, color: '#666' },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  errorText: { fontSize: 18, color: '#666', marginBottom: 20 },
  backButton: { backgroundColor: 'tomato', padding: 15, borderRadius: 8 },
  backButtonText: { color: 'white', fontWeight: 'bold' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#333' },
  orderInfo: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 15 },
  orderId: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  orderDate: { fontSize: 14, color: '#666', marginTop: 5 },
  orderTotal: { fontSize: 16, fontWeight: 'bold', color: 'green', marginTop: 5 },
  statusSection: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  statusContainer: { flexDirection: 'row', alignItems: 'center', padding: 15, borderWidth: 2, borderRadius: 10, backgroundColor: '#f9f9f9' },
  statusIcon: { fontSize: 24, marginRight: 10 },
  statusText: { fontSize: 18, fontWeight: 'bold' },
  trackingNumber: { fontSize: 14, color: '#666', marginTop: 10 },
  estimatedDelivery: { fontSize: 14, color: '#666', marginTop: 5 },
  itemsSection: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 15 },
  itemCard: { borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 10 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  itemDetails: { fontSize: 14, color: '#666', marginTop: 2 },
  itemPrice: { fontSize: 16, color: 'green', fontWeight: 'bold', marginTop: 2 },
  addressSection: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 15 },
  addressCard: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 8 },
  addressType: { fontSize: 12, fontWeight: 'bold', color: 'tomato', marginBottom: 5 },
  addressText: { fontSize: 14, color: '#333', lineHeight: 20 },
  phoneText: { fontSize: 14, color: '#666', marginTop: 5 },
  cancelButton: { backgroundColor: 'red', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  cancelButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});