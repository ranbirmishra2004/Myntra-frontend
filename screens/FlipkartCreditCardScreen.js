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
    backgroundColor: '#34A853', // A green color often associated with Flipkart
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    margin: 15,
    marginTop: 0,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

const FlipkartCreditCardScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const features = [
    { icon: 'shopping-outline', text: 'Exclusive Flipkart offers & discounts' },
    { icon: 'gift-outline', text: 'Up to ₹2000 welcome benefits' },
    { icon: 'credit-card-outline', text: 'Accelerated rewards on lifestyle categories' },
    { icon: 'currency-inr', text: 'No joining fee, low annual fee' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Flipkart Credit Card</Text>
      </View>
      <ScrollView>
        <Image
          source={{ uri: 'https://via.placeholder.com/600x300/F0F0F0/000000?text=Flipkart+Credit+Card' }} // Placeholder image
          style={styles.cardImage}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Gateway to Smarter Shopping!</Text>
          <Text style={styles.sectionContent}>
            The Flipkart Credit Card brings you a world of benefits, making your online shopping experience even more rewarding. Enjoy special privileges tailored for Flipkart users.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features & Benefits</Text>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <MaterialCommunityIcons name={feature.icon} size={20} color={styles.applyButton.backgroundColor} />
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Application Process</Text>
          <Text style={styles.sectionContent}>
            Apply online for a quick approval process. Get instant digital card details and start shopping immediately!
          </Text>
          <Text style={styles.sectionContent}>
            Documentation required: PAN Card, Address Proof, Income Proof.
          </Text>
        </View>

        <TouchableOpacity style={styles.applyButton} onPress={() => alert('Applying for Flipkart Credit Card!')}>
          <Text style={styles.applyButtonText}>Apply Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default FlipkartCreditCardScreen;