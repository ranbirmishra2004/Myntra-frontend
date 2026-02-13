import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const notifications = [
  { id: '1', title: 'New Offer!', message: 'Get 50% off on your next purchase.', date: '2 hours ago' },
  { id: '2', title: 'Order Shipped', message: 'Your order #12345 has been shipped and will arrive tomorrow!', date: '5 hours ago' },
  { id: '3', title: 'New Collection Alert!', message: 'Don\'t miss out on the latest winter collection. Shop now!', date: 'Yesterday' },
  { id: '4', title: 'Price Drop', message: 'The item in your wishlist just dropped in price!', date: 'Yesterday' },
  { id: '5', title: 'Personalized Pick', message: 'We found some styles you might love. Check them out!', date: '2 days ago' },
  { id: '6', title: 'Account Activity', message: 'Your login was successful from a new device.', date: '3 days ago' },
  { id: '7', title: 'Reminder: Complete Your Order', message: 'Items in your cart are waiting. Complete your purchase now!', date: '4 days ago' },
  { id: '8', title: 'Exclusive Sale', message: 'Members-only sale starts soon. Get ready to grab deals!', date: '1 week ago' },
  { id: '9', title: 'Feedback Requested', message: 'How was your recent purchase? Share your experience.', date: '1 week ago' },
  { id: '10', title: 'Wishlist Item Back in Stock!', message: 'Your favorite item is back! Limited stock available.', date: '2 weeks ago' },
];

const NotificationsScreen = () => {
  const renderItem = ({ item }) => (
    <View style={styles.notificationCard}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.message}>{item.message}</Text>
      <Text style={styles.date}>{item.date}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Notifications</Text>
      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  notificationCard: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  message: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
});

export default NotificationsScreen;

