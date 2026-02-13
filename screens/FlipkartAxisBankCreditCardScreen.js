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
  cardImage: {
    width: '90%',
    height: 200,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginVertical: 20,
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

const FlipkartAxisBankCreditCardScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const features = [
    { icon: 'cash-multiple', text: '5% Cashback on Flipkart & Myntra' },
    { icon: 'gift-outline', text: '₹500 Welcome Voucher on activation' },
    { icon: 'currency-inr', text: '1.5% Cashback on other spends' },
    { icon: 'credit-card-outline', text: 'No annual fee for spends above ₹2 Lakhs' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Flipkart Axis Bank Credit Card</Text>
      </View>
      <ScrollView>
        <Image
          source={{ uri: 'https://via.placeholder.com/600x300/FF5722/FFFFFF?text=Flipkart+Axis+Bank+Card' }} // Placeholder image
          style={styles.cardImage}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Unlock Unbeatable Rewards!</Text>
          <Text style={styles.sectionContent}>
            The Flipkart Axis Bank Credit Card is your ultimate shopping companion, designed to give you maximum savings and benefits on your favorite platforms.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features & Benefits</Text>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <MaterialCommunityIcons name={feature.icon} size={20} color={theme.accent} />
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Eligibility & Application</Text>
          <Text style={styles.sectionContent}>
            Applying is quick and easy! Check your eligibility and complete your application online in minutes. Enjoy a seamless digital experience.
          </Text>
          <Text style={styles.sectionContent}>
            Minimum Age: 18 years | Minimum Income: ₹15,000/month (salaried) or ₹30,000/month (self-employed).
          </Text>
        </View>

        <TouchableOpacity style={styles.applyButton} onPress={() => alert('Applying for Flipkart Axis Bank Credit Card!')}>
          <Text style={styles.applyButtonText}>Apply Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default FlipkartAxisBankCreditCardScreen;