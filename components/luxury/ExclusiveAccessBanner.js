import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const ExclusiveAccessBanner = ({ navigation }) => (
  <LinearGradient
    colors={['#1a1a1a', '#000000']}
    style={luxuryStyles.exclusiveAccessBannerContainer}
  >
    <View style={luxuryStyles.exclusiveAccessContent}>
      <Text style={luxuryStyles.exclusiveAccessTitle}>Become a Luxe Insider</Text>
      <Text style={luxuryStyles.exclusiveAccessSubtitle}>
        Gain early access to collections, private sales & concierge support.
      </Text>
      <Pressable style={luxuryStyles.exclusiveAccessButton}>
        <Text style={luxuryStyles.exclusiveAccessButtonText}>JOIN LUXE</Text>
      </Pressable>
    </View>
  </LinearGradient>
);

const luxuryStyles = StyleSheet.create({
  exclusiveAccessBannerContainer: {
    borderRadius: 15,
    marginHorizontal: 15,
    marginVertical: 20,
    padding: 25,
    alignItems: 'center',
  },
  exclusiveAccessContent: {
    alignItems: 'center',
  },
  exclusiveAccessTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    letterSpacing: 1,
    textAlign: 'center',
    color: 'gold',
  },
  exclusiveAccessSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: 'silver',
  },
  exclusiveAccessButton: {
    borderWidth: 1,
    borderColor: 'gold',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
  },
  exclusiveAccessButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: 'gold',
  },
});

export default ExclusiveAccessBanner;
