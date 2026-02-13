import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';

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
  orderCard: {
    backgroundColor: theme.card,
    padding: 15,
    borderRadius: 8,
    marginHorizontal: 15,
    marginBottom: 10,
    marginTop: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
    alignItems: 'center',
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.text,
  },
  orderStatus: {
    fontSize: 14,
    fontWeight: 'bold',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 5,
    overflow: 'hidden',
  },
  statusDelivered: {
    backgroundColor: '#e6ffe6', // Light green
    color: '#008000', // Dark green
  },
  statusProcessing: {
    backgroundColor: '#fffbe6', // Light yellow
    color: '#ffa500', // Orange
  },
  statusCancelled: {
    backgroundColor: '#ffe6e6', // Light red
    color: '#ff0000', // Red
  },
  orderDate: {
    fontSize: 12,
    color: theme.textSecondary,
    marginBottom: 10,
  },
  itemsContainer: {
    marginBottom: 10,
    borderTopWidth: 1,
    borderTopColor: theme.border,
    paddingTop: 10,
  },
  itemText: {
    fontSize: 14,
    color: theme.text,
    marginBottom: 3,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.text,
    textAlign: 'right',
    marginTop: 10,
  },
  viewDetailsButton: {
    backgroundColor: theme.accent,
    paddingVertical: 8,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  viewDetailsButtonText: {
    color: theme.buttonText,
    fontWeight: 'bold',
  },
});

const OrdersScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const dummyOrders = [
    {
      id: '1',
      orderId: 'MYNTR0012345678',
      date: '2023-10-26',
      status: 'Delivered',
      total: '₹1299',
      items: [
        { name: 'Men Solid Polo Collar T-shirt', qty: 1, price: '₹699' },
        { name: 'Men Slim Fit Jeans', qty: 1, price: '₹600' },
      ],
    },
    {
      id: '2',
      orderId: 'MYNTR0012345679',
      date: '2023-10-20',
      status: 'Delivered',
      total: '₹850',
      items: [{ name: 'Women Printed Kurta', qty: 1, price: '₹850' }],
    },
    {
      id: '3',
      orderId: 'MYNTR0012345680',
      date: '2023-11-01',
      status: 'Processing',
      total: '₹2499',
      items: [
        { name: 'Unisex Smartwatch', qty: 1, price: '₹1999' },
        { name: 'Bluetooth Earbuds', qty: 1, price: '₹500' },
      ],
    },
    {
      id: '4',
      orderId: 'MYNTR0012345681',
      date: '2023-10-15',
      status: 'Cancelled',
      total: '₹399',
      items: [{ name: 'Face Wash', qty: 2, price: '₹199' }],
    },
    {
      id: '5',
      orderId: 'MYNTR0012345682',
      date: '2023-09-28',
      status: 'Delivered',
      total: '₹1500',
      items: [{ name: 'Casual Backpack', qty: 1, price: '₹1500' }],
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered':
        return styles.statusDelivered;
      case 'Processing':
        return styles.statusProcessing;
      case 'Cancelled':
        return styles.statusCancelled;
      default:
        return {};
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>
      <ScrollView>
        {dummyOrders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={80} color={theme.textSecondary} />
            <Text style={styles.emptyText}>You haven't placed any orders yet!</Text>
            <Text style={styles.emptyText}>Start shopping to see your orders here.</Text>
          </View>
        ) : (
          dummyOrders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderId}>Order ID: {order.orderId}</Text>
                <Text style={[styles.orderStatus, getStatusStyle(order.status)]}>{order.status}</Text>
              </View>
              <Text style={styles.orderDate}>Order Date: {order.date}</Text>
              <View style={styles.itemsContainer}>
                {order.items.map((item, index) => (
                  <Text key={index} style={styles.itemText}>
                    • {item.name} (Qty: {item.qty}) - {item.price}
                  </Text>
                ))}
              </View>
              <Text style={styles.orderTotal}>Total: {order.total}</Text>
              <TouchableOpacity style={styles.viewDetailsButton} onPress={() => alert(`View details for Order ID: ${order.orderId}`)}>
                <Text style={styles.viewDetailsButtonText}>VIEW DETAILS</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default OrdersScreen;
