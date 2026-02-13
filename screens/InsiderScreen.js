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
  banner: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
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
    marginBottom: 10,
  },
  featureText: {
    fontSize: 14,
    color: theme.text,
    marginLeft: 10,
  },
  tierCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.background,
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: theme.border,
  },
  tierIcon: {
    marginRight: 10,
  },
  tierTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.text,
  },
  tierDescription: {
    fontSize: 12,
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

const InsiderScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const benefits = [
    { icon: 'star-outline', text: 'Early Access to Sales & Events' },
    { icon: 'percent', text: 'Extra Discounts & Offers' },
    { icon: 'gift-outline', text: 'Special Birthday & Anniversary Vouchers' },
    { icon: 'truck-delivery-outline', text: 'Priority Customer Support' },
  ];

  const tiers = [
    { name: 'Insider', points: '0-5000 points', benefits: 'Basic benefits', icon: 'shoe-formal' },
    { name: 'Elite', points: '5001-15000 points', benefits: 'Enhanced benefits & rewards', icon: 'crown' },
    { name: 'Icon', points: '>15000 points', benefits: 'Exclusive privileges & experiences', icon: 'diamond-stone' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Myntra Insider</Text>
      </View>
      <ScrollView>
        {/* Placeholder for an attractive banner image */}
        <Image
          source={{ uri: 'https://via.placeholder.com/600x150/FF4081/FFFFFF?text=Myntra+Insider+Banner' }}
          style={styles.banner}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Insider Status</Text>
          <Text style={styles.sectionContent}>
            You are currently an <Text style={{ fontWeight: 'bold', color: theme.accent }}>Insider</Text> with 1250 points.
            Earn more points to unlock higher tiers and exclusive benefits!
          </Text>
          <TouchableOpacity style={[styles.callToAction, { marginHorizontal: 0, marginTop: 10 }]} onPress={() => alert('View your points history!')}>
            <Text style={styles.callToActionText}>View My Points History</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Exclusive Benefits</Text>
          {benefits.map((benefit, index) => (
            <View key={index} style={styles.featureItem}>
              <MaterialCommunityIcons name={benefit.icon} size={20} color={theme.accent} />
              <Text style={styles.featureText}>{benefit.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Insider Tiers</Text>
          {tiers.map((tier, index) => (
            <View key={index} style={styles.tierCard}>
              <MaterialCommunityIcons name={tier.icon} size={24} color={theme.text} style={styles.tierIcon} />
              <View>
                <Text style={styles.tierTitle}>{tier.name}</Text>
                <Text style={styles.tierDescription}>{tier.points} • {tier.benefits}</Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.callToAction} onPress={() => alert('Explore all Insider offers!')}>
          <Text style={styles.callToActionText}>Explore All Insider Offers</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default InsiderScreen;
