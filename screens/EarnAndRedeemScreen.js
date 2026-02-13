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
  balanceCard: {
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
  earningOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  earningText: {
    fontSize: 14,
    color: theme.text,
    marginLeft: 10,
    flexShrink: 1,
  },
  redemptionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  redemptionText: {
    fontSize: 16,
    color: theme.text,
  },
  redemptionPoints: {
    fontSize: 14,
    color: theme.textSecondary,
  },
  callToAction: {
    backgroundColor: theme.accent,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    margin: 15,
    marginTop: 0,
  },
  callToActionText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

const EarnAndRedeemScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const currentPoints = 1250;

  const earningWays = [
    { icon: 'shopping-outline', text: 'Shop on Myntra: Earn 1 point for every ₹100 spent.' },
    { icon: 'account-group-outline', text: 'Refer a Friend: Get 500 points when your friend makes their first purchase.' },
    { icon: 'clipboard-text-outline', text: 'Complete Surveys: Participate in product surveys for bonus points.' },
  ];

  const redemptionOptions = [
    { description: '₹100 Myntra Voucher', points: 1000 },
    { description: '₹250 Myntra Voucher', points: 2000 },
    { description: 'Exclusive Discounts', points: 'Varies' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Earn & Redeem</Text>
      </View>
      <ScrollView>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Your Reward Points</Text>
          <Text style={styles.balanceAmount}>{currentPoints}</Text>
          <Text style={styles.sectionContent}>Your points expire on 31 Dec 2024</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How to Earn More Points</Text>
          {earningWays.map((way, index) => (
            <View key={index} style={styles.earningOption}>
              <MaterialCommunityIcons name={way.icon} size={20} color={theme.accent} />
              <Text style={styles.earningText}>{way.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Redeem Your Points</Text>
          {redemptionOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.redemptionOption, index === redemptionOptions.length - 1 && { borderBottomWidth: 0 }]}
              onPress={() => alert(`Redeeming ${option.points} points for ${option.description}`)}
            >
              <Text style={styles.redemptionText}>{option.description}</Text>
              <Text style={styles.redemptionPoints}>{option.points} pts</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.callToAction} onPress={() => alert('View all rewards and offers!')}>
          <Text style={styles.callToActionText}>View All Rewards</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default EarnAndRedeemScreen;