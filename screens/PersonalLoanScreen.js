import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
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
  loanImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
    marginBottom: 20,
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
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: theme.text,
    marginLeft: 10,
    flexShrink: 1,
  },
  applyButton: {
    backgroundColor: theme.accent,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    margin: 15,
    marginTop: 0,
  },
  applyButtonText: {
    color: theme.buttonText,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

const PersonalLoanScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const features = [
    { icon: 'currency-inr', text: 'Loan Amounts from ₹50,000 to ₹15 Lakhs' },
    { icon: 'percent', text: 'Attractive Interest Rates starting from 10.99% p.a.' },
    { icon: 'calendar-range', text: 'Flexible Repayment Tenure up to 60 months' },
    { icon: 'speedometer', text: 'Quick Disbursal within 24-48 hours' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Personal Loan</Text>
      </View>
      <ScrollView>
        <Image
          source={{ uri: 'https://via.placeholder.com/600x180/673AB7/FFFFFF?text=Personal+Loan' }} // Placeholder image
          style={styles.loanImage}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Get Instant Funds for Your Needs!</Text>
          <Text style={styles.sectionContent}>
            Whether it's for a wedding, medical emergency, home renovation, or any other personal expense, Myntra's Personal Loan partners offer quick and hassle-free financial solutions.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Highlights</Text>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <MaterialCommunityIcons name={feature.icon} size={20} color={theme.accent} />
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Eligibility Criteria</Text>
          <Text style={styles.sectionContent}>
            - Age: 21 to 58 years {'\n'}
            - Employment: Salaried or Self-Employed with stable income {'\n'}
            - Credit Score: Good credit history (CIBIL score > 700 recommended) {'\n'}
            - Nationality: Indian Resident
          </Text>
        </View>

        <TouchableOpacity style={styles.applyButton} onPress={() => alert('Checking eligibility for Personal Loan!')}>
          <Text style={styles.applyButtonText}>Check Eligibility & Apply</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default PersonalLoanScreen;