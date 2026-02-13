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
  walletBalanceCard: {
    backgroundColor: theme.card,
    margin: 15,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  balanceLabel: {
    fontSize: 16,
    color: theme.textSecondary,
    marginBottom: 5,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.text,
  },
  addMoneyButton: {
    backgroundColor: theme.accent,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 15,
  },
  addMoneyButtonText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 10,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.card,
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 16,
    color: theme.text,
  },
  transactionDate: {
    fontSize: 12,
    color: theme.textSecondary,
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.text,
  },
  paymentMethodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.card,
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  paymentMethodText: {
    fontSize: 16,
    color: theme.text,
    marginLeft: 10,
    flex: 1,
  },
});

const WalletScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const dummyTransactions = [
    { id: '1', description: 'Order #MYNTR12345', amount: '-₹799', date: 'Oct 25, 2023' },
    { id: '2', description: 'Wallet Top-up', amount: '+₹500', date: 'Oct 20, 2023' },
    { id: '3', description: 'Refund: Order #MYNTR67890', amount: '+₹1200', date: 'Oct 18, 2023' },
    { id: '4', description: 'Order #MYNTR11223', amount: '-₹349', date: 'Oct 10, 2023' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Myntra Wallet</Text>
      </View>
      <ScrollView>
        <View style={styles.walletBalanceCard}>
          <Text style={styles.balanceLabel}>Current Balance</Text>
          <Text style={styles.balanceAmount}>₹1501</Text>
          <TouchableOpacity style={styles.addMoneyButton} onPress={() => alert('Add Money feature coming soon!')}>
            <Text style={styles.addMoneyButtonText}>Add Money</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        {dummyTransactions.map((item) => (
          <View key={item.id} style={styles.transactionItem}>
            <View style={styles.transactionDetails}>
              <Text style={styles.transactionDescription}>{item.description}</Text>
              <Text style={styles.transactionDate}>{item.date}</Text>
            </View>
            <Text style={[styles.transactionAmount, { color: item.amount.startsWith('-') ? 'red' : 'green' }]}>
              {item.amount}
            </Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Payment Methods</Text>
        <TouchableOpacity style={styles.paymentMethodCard} onPress={() => alert('Manage cards coming soon!')}>
          <Ionicons name="card-outline" size={24} color={theme.text} />
          <Text style={styles.paymentMethodText}>Credit/Debit Cards</Text>
          <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.paymentMethodCard} onPress={() => alert('Manage UPI coming soon!')}>
          <Ionicons name="wallet-outline" size={24} color={theme.text} />
          <Text style={styles.paymentMethodText}>UPI / Net Banking</Text>
          <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.paymentMethodCard} onPress={() => alert('Manage Wallets coming soon!')}>
          <Ionicons name="phone-portrait-outline" size={24} color={theme.text} />
          <Text style={styles.paymentMethodText}>Other Wallets</Text>
          <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default WalletScreen;
