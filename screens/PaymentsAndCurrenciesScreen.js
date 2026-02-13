import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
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
  section: {
    backgroundColor: theme.card,
    margin: 15,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 10,
  },
  sectionContent: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 20,
    marginBottom: 10,
  },
  paymentMethodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  paymentMethodText: {
    fontSize: 16,
    color: theme.text,
    marginLeft: 10,
    flex: 1,
  },
  paymentMethodIcon: {
    width: 30,
    textAlign: 'center',
  },
  addPaymentButton: {
    backgroundColor: theme.accent,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginVertical: 10,
  },
  addPaymentButtonText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: 'bold',
  },
  currencySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  currencyText: {
    fontSize: 16,
    color: theme.text,
  },
});

const PaymentsAndCurrenciesScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const savedCards = [
    { id: '1', type: 'Visa', last4: '4242', icon: 'credit-card-settings-outline' },
    { id: '2', type: 'Mastercard', last4: '5555', icon: 'credit-card-settings-outline' },
  ];

  const savedUpi = [
    { id: '1', name: 'ranbir.m@bank', icon: 'qrcode-scan' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payments & Currencies</Text>
      </View>
      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Saved Payment Methods</Text>
          {savedCards.length > 0 && (
            <View>
              <Text style={styles.sectionContent}>Credit/Debit Cards</Text>
              {savedCards.map((card, index) => (
                <TouchableOpacity
                  key={card.id}
                  style={[styles.paymentMethodItem, index === savedCards.length - 1 && { borderBottomWidth: 0 }]}
                  onPress={() => alert(`Manage card ending in ${card.last4}`)}
                >
                  <MaterialCommunityIcons name={card.icon} size={24} color={theme.text} style={styles.paymentMethodIcon} />
                  <Text style={styles.paymentMethodText}>{card.type} ending in {card.last4}</Text>
                  <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
                </TouchableOpacity>
              ))}
            </View>
          )}

          {savedUpi.length > 0 && (
            <View style={{ marginTop: 15 }}>
              <Text style={styles.sectionContent}>UPI</Text>
              {savedUpi.map((upi, index) => (
                <TouchableOpacity
                  key={upi.id}
                  style={[styles.paymentMethodItem, index === savedUpi.length - 1 && { borderBottomWidth: 0 }]}
                  onPress={() => alert(`Manage UPI: ${upi.name}`)}
                >
                  <MaterialCommunityIcons name={upi.icon} size={24} color={theme.text} style={styles.paymentMethodIcon} />
                  <Text style={styles.paymentMethodText}>{upi.name}</Text>
                  <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
                </TouchableOpacity>
              ))}
            </View>
          )}

          <TouchableOpacity style={styles.addPaymentButton} onPress={() => alert('Add new payment method!')}>
            <Text style={styles.addPaymentButtonText}>Add New Payment Method</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Currency Preferences</Text>
          <TouchableOpacity style={styles.currencySelector} onPress={() => alert('Change currency preference')}>
            <Text style={styles.currencyText}>Shopping Currency</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={[styles.currencyText, { marginRight: 5, color: theme.textSecondary }]}>INR (Indian Rupee)</Text>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default PaymentsAndCurrenciesScreen;