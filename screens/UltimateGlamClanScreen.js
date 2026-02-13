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
    height: 200,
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
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  benefitText: {
    fontSize: 14,
    color: theme.text,
    marginLeft: 10,
    flexShrink: 1,
  },
  joinButton: {
    backgroundColor: theme.accent,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    margin: 15,
    marginTop: 0,
  },
  joinButtonText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

const UltimateGlamClanScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const benefits = [
    'Exclusive access to influencer collaborations and fashion events.',
    'Early previews and discounts on upcoming beauty and fashion launches.',
    'Opportunities to get featured on Myntra\'s social media channels.',
    'Connect with a community of fashion-forward individuals and industry experts.',
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ultimate Glam Clan</Text>
      </View>
      <ScrollView>
        <Image
          source={{ uri: 'https://via.placeholder.com/600x200/FFC0CB/FFFFFF?text=Ultimate+Glam+Clan' }}
          style={styles.banner}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What is the Glam Clan?</Text>
          <Text style={styles.sectionContent}>
            The Ultimate Glam Clan is an exclusive community for Myntra's most influential and passionate fashion and beauty enthusiasts. If you live and breathe style, this is your tribe!
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Benefits</Text>
          {benefits.map((benefit, index) => (
            <View key={index} style={styles.benefitItem}>
              <MaterialCommunityIcons name="star-circle" size={20} color={theme.accent} />
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How to Join</Text>
          <Text style={styles.sectionContent}>
            The Glam Clan is an invite-only community. We regularly scout for trendsetters, style icons, and content creators on social media. Keep tagging @Myntra in your posts, and who knows, you might be our next pick!
          </Text>
          <Text style={styles.sectionContent}>
            You can also express your interest by applying through our website. Our team will review your profile.
          </Text>
        </View>

        <TouchableOpacity style={styles.joinButton} onPress={() => alert('Apply for the Glam Clan!')}>
          <Text style={styles.joinButtonText}>Apply Now!</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default UltimateGlamClanScreen;