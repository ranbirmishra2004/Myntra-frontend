import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';

const LuxurySmartFeatures = () => (
  <View style={luxuryStyles.sectionWrapper}>
    <Text style={luxuryStyles.sectionTitle}>LUXE EXPERIENCE</Text>
    <View style={luxuryStyles.featureGrid}>
      <View style={luxuryStyles.featureItem}>
        <Feather name="shopping-bag" size={24} color="gold" />
        <Text style={luxuryStyles.featureText}>Italian Leather & Craft</Text>
      </View>
      <View style={luxuryStyles.featureItem}>
        <MaterialIcons name="verified-user" size={24} color="gold" />
        <Text style={luxuryStyles.featureText}>Authenticity Guarantee</Text>
      </View>
      <View style={luxuryStyles.featureItem}>
        <Feather name="gift" size={24} color="gold" />
        <Text style={luxuryStyles.featureText}>Luxury Packaging</Text>
      </View>
      <View style={luxuryStyles.featureItem}>
        <Feather name="truck" size={24} color="gold" />
        <Text style={luxuryStyles.featureText}>Priority Express</Text>
      </View>
      <View style={luxuryStyles.featureItem}>
        <MaterialIcons name="wc" size={24} color="gold" />
        <Text style={luxuryStyles.featureText}>White-Glove Returns</Text>
      </View>
    </View>
  </View>
);

const luxuryStyles = StyleSheet.create({
  sectionWrapper: {
    marginVertical: 15,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    letterSpacing: 1,
    color: 'gold',
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  featureItem: {
    width: '48%',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
    backgroundColor: '#111',
  },
  featureText: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'silver',
  },
});

export default LuxurySmartFeatures;