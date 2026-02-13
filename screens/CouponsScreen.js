import React, { useState } from 'react';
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
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: theme.primary,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    paddingVertical: 10,
  },
  tabButton: {
    paddingBottom: 5,
  },
  tabButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: theme.accent,
  },
  tabText: {
    fontSize: 16,
    color: theme.textSecondary,
    fontWeight: 'bold',
  },
  tabTextActive: {
    color: theme.text,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 10,
  },
  couponCard: {
    backgroundColor: theme.card,
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    flexDirection: 'row',
    overflow: 'hidden',
    borderLeftWidth: 5,
    borderLeftColor: theme.accent,
  },
  couponDetails: {
    padding: 15,
    flex: 1,
  },
  couponCodeContainer: {
    backgroundColor: theme.accent,
    padding: 5,
    borderRadius: 5,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  couponCode: {
    color: theme.buttonText,
    fontWeight: 'bold',
    fontSize: 12,
  },
  couponDiscount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
  },
  couponDescription: {
    fontSize: 13,
    color: theme.textSecondary,
    marginTop: 5,
  },
  couponExpiry: {
    fontSize: 12,
    color: 'red',
    marginTop: 8,
  },
  applyButton: {
    backgroundColor: theme.accent,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyButtonText: {
    color: theme.buttonText,
    fontWeight: 'bold',
    transform: [{ rotate: '90deg' }],
  },
  expiredButton: {
    backgroundColor: theme.textSecondary,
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

const CouponsScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const [activeTab, setActiveTab] = useState('Available');

  const availableCoupons = [
    { id: '1', code: 'MYNTRA200', discount: '₹200 OFF', description: 'On orders above ₹1500. Valid for new users.', expiry: 'Exp: 31 Dec 2023' },
    { id: '2', code: 'FLAT10', discount: 'Flat 10% OFF', description: 'Max discount ₹500. For all users.', expiry: 'Exp: 15 Jan 2024' },
    { id: '3', code: 'WELCOME50', discount: '50% OFF', description: 'Up to ₹300 on first purchase.', expiry: 'Exp: 28 Feb 2024' },
  ];

  const expiredCoupons = [
    { id: '4', code: 'OLDDISCOUNT', discount: '₹100 OFF', description: 'On orders above ₹1000.', expiry: 'Expired: 30 Sep 2023' },
  ];

  const renderCoupons = (coupons, isExpired = false) => {
    if (coupons.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Ionicons name="pricetag-outline" size={80} color={theme.textSecondary} />
          <Text style={styles.emptyText}>No {isExpired ? 'expired' : 'available'} coupons at the moment.</Text>
          {!isExpired && <Text style={styles.emptyText}>Check back later for exciting offers!</Text>}
        </View>
      );
    }
    return coupons.map((coupon) => (
      <View key={coupon.id} style={styles.couponCard}>
        <View style={styles.couponDetails}>
          <View style={[styles.couponCodeContainer, { backgroundColor: isExpired ? theme.textSecondary : theme.accent }]}>
            <Text style={styles.couponCode}>{coupon.code}</Text>
          </View>
          <Text style={styles.couponDiscount}>{coupon.discount}</Text>
          <Text style={styles.couponDescription}>{coupon.description}</Text>
          <Text style={styles.couponExpiry}>{coupon.expiry}</Text>
        </View>
        <TouchableOpacity
          style={[styles.applyButton, isExpired && styles.expiredButton]}
          onPress={() => alert(isExpired ? 'This coupon has expired.' : `Applying coupon: ${coupon.code}`)}
          disabled={isExpired}
        >
          <Text style={styles.applyButtonText}>{isExpired ? 'EXPIRED' : 'APPLY'}</Text>
        </TouchableOpacity>
      </View>
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Coupons</Text>
      </View>

      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Available' && styles.tabButtonActive]}
          onPress={() => setActiveTab('Available')}
        >
          <Text style={[styles.tabText, activeTab === 'Available' && styles.tabTextActive]}>Available</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Expired' && styles.tabButtonActive]}
          onPress={() => setActiveTab('Expired')}
        >
          <Text style={[styles.tabText, activeTab === 'Expired' && styles.tabTextActive]}>Expired</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        {activeTab === 'Available' && renderCoupons(availableCoupons)}
        {activeTab === 'Expired' && renderCoupons(expiredCoupons, true)}
      </ScrollView>
    </View>
  );
};

export default CouponsScreen;