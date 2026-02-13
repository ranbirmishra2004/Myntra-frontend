import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import { API_URL } from '@env';

export default function CheckoutScreen({ route, navigation }) {
  const { totalAmount, items } = route.params;
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [finalAmount, setFinalAmount] = useState(totalAmount);
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [orderNotes, setOrderNotes] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAddresses();
  }, []);

  useEffect(() => {
    setFinalAmount(totalAmount - discountAmount);
  }, [discountAmount, totalAmount]);

  const fetchAddresses = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.get(`${API_URL}/addresses`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAddresses(res.data);
      // Auto-select default address if available
      const defaultAddress = res.data.find(addr => addr.isDefault);
      if (defaultAddress) {
        setSelectedAddressId(defaultAddress._id);
      }
    } catch (err) {
      console.log('Error fetching addresses:', err);
    }
  };

  const applyCoupon = () => {
    if (!couponCode.trim()) {
      Alert.alert('Error', 'Please enter a coupon code');
      return;
    }

    // Simple coupon validation (in real app, this would be server-side)
    if (couponCode.toUpperCase() === 'MYNTRA10') {
      setDiscountAmount(totalAmount * 0.1); // 10% discount
      Alert.alert('Success', 'Coupon applied! 10% discount');
    } else if (couponCode.toUpperCase() === 'WELCOME20') {
      setDiscountAmount(totalAmount * 0.2); // 20% discount
      Alert.alert('Success', 'Coupon applied! 20% discount');
    } else {
      Alert.alert('Invalid Coupon', 'Please enter a valid coupon code');
    }
  };

  const placeOrder = async () => {
    if (!selectedAddressId) {
      Alert.alert('Address Required', 'Please select a delivery address');
      return;
    }

    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('token');
      const orderData = {
        addressId: selectedAddressId,
        paymentMethod,
        orderNotes,
        couponCode: couponCode || undefined,
      };

      const res = await axios.post(`${API_URL}/orders`, orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      Alert.alert('Success', `Order placed successfully!\nTracking ID: ${res.data.trackingNumber}`, [
        { text: 'OK', onPress: () => navigation.navigate('Home') }
      ]);
    } catch (err) {
      Alert.alert('Error', 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const renderAddress = ({ item }) => (
    <TouchableOpacity
      style={[styles.addressItem, selectedAddressId === item._id && styles.selectedAddress]}
      onPress={() => setSelectedAddressId(item._id)}
    >
      <Text style={styles.addressType}>{item.type.toUpperCase()}</Text>
      <Text style={styles.addressText}>
        {item.name}, {item.addressLine1}
        {item.addressLine2 && `, ${item.addressLine2}`}
        {`\n${item.city}, ${item.state} - ${item.pincode}`}
      </Text>
      <Text style={styles.phoneText}>Phone: {item.phone}</Text>
      {item.isDefault && <Text style={styles.defaultText}>DEFAULT</Text>}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Checkout</Text>

      {/* Order Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Summary</Text>
        {items && items.map((item, index) => (
          <View key={index} style={styles.orderItem}>
            <Text style={styles.itemName}>{item.product.name}</Text>
            <Text style={styles.itemDetails}>Size: {item.size} | Qty: {item.quantity}</Text>
            <Text style={styles.itemPrice}>₹{item.product.price * item.quantity}</Text>
          </View>
        ))}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Subtotal:</Text>
          <Text style={styles.totalValue}>₹{totalAmount}</Text>
        </View>
        {discountAmount > 0 && (
          <View style={styles.totalRow}>
            <Text style={styles.discountLabel}>Discount:</Text>
            <Text style={styles.discountValue}>-₹{discountAmount}</Text>
          </View>
        )}
        <View style={styles.totalRow}>
          <Text style={styles.finalTotalLabel}>Total:</Text>
          <Text style={styles.finalTotalValue}>₹{finalAmount}</Text>
        </View>
      </View>

      {/* Delivery Address */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        {addresses.length > 0 ? (
          <FlatList
            data={addresses}
            renderItem={renderAddress}
            keyExtractor={(item) => item._id}
            scrollEnabled={false}
          />
        ) : (
          <Text style={styles.noAddressText}>No addresses found. Please add an address in your profile.</Text>
        )}
      </View>

      {/* Coupon Code */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Coupon Code</Text>
        <View style={styles.couponContainer}>
          <TextInput
            style={styles.couponInput}
            placeholder="Enter coupon code"
            value={couponCode}
            onChangeText={setCouponCode}
            autoCapitalize="characters"
          />
          <TouchableOpacity style={styles.applyButton} onPress={applyCoupon}>
            <Text style={styles.applyButtonText}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Payment Method */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <TouchableOpacity
          style={[styles.paymentOption, paymentMethod === 'Cash on Delivery' && styles.selectedPayment]}
          onPress={() => setPaymentMethod('Cash on Delivery')}
        >
          <Text style={styles.paymentText}>Cash on Delivery</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.paymentOption, paymentMethod === 'Online Payment' && styles.selectedPayment]}
          onPress={() => setPaymentMethod('Online Payment')}
        >
          <Text style={styles.paymentText}>Online Payment (Coming Soon)</Text>
        </TouchableOpacity>
      </View>

      {/* Order Notes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Notes (Optional)</Text>
        <TextInput
          style={styles.notesInput}
          placeholder="Any special instructions..."
          value={orderNotes}
          onChangeText={setOrderNotes}
          multiline
          numberOfLines={3}
        />
      </View>

      <TouchableOpacity
        style={[styles.placeOrderButton, loading && styles.disabledButton]}
        onPress={placeOrder}
        disabled={loading || !selectedAddressId}
      >
        <Text style={styles.placeOrderText}>
          {loading ? 'Placing Order...' : `Place Order - ₹${finalAmount}`}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#333' },
  section: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  orderItem: { borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 10 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  itemDetails: { fontSize: 14, color: '#666', marginTop: 2 },
  itemPrice: { fontSize: 16, color: 'green', fontWeight: 'bold', marginTop: 2 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  totalLabel: { fontSize: 16, color: '#666' },
  totalValue: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  discountLabel: { fontSize: 16, color: 'green' },
  discountValue: { fontSize: 16, fontWeight: 'bold', color: 'green' },
  finalTotalLabel: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  finalTotalValue: { fontSize: 18, fontWeight: 'bold', color: 'tomato' },
  addressItem: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 15, marginBottom: 10 },
  selectedAddress: { borderColor: 'tomato', backgroundColor: '#fff5f5' },
  addressType: { fontSize: 12, fontWeight: 'bold', color: 'tomato', marginBottom: 5 },
  addressText: { fontSize: 14, color: '#333', lineHeight: 20 },
  phoneText: { fontSize: 14, color: '#666', marginTop: 5 },
  defaultText: { fontSize: 10, color: 'green', fontWeight: 'bold', marginTop: 5 },
  noAddressText: { fontSize: 14, color: '#666', fontStyle: 'italic', textAlign: 'center' },
  couponContainer: { flexDirection: 'row', alignItems: 'center' },
  couponInput: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginRight: 10, fontSize: 16 },
  applyButton: { backgroundColor: 'tomato', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  applyButtonText: { color: 'white', fontWeight: 'bold' },
  paymentOption: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 15, marginBottom: 10 },
  selectedPayment: { borderColor: 'tomato', backgroundColor: '#fff5f5' },
  paymentText: { fontSize: 16, color: '#333' },
  notesInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16, textAlignVertical: 'top' },
  placeOrderButton: { backgroundColor: 'tomato', padding: 18, borderRadius: 10, alignItems: 'center', marginTop: 10, marginBottom: 30 },
  disabledButton: { backgroundColor: '#ccc' },
  placeOrderText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});