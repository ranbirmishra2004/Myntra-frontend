import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, ActivityIndicator, Text, Animated, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Import newly created luxury components
import LuxuryHeader from '../components/luxury/LuxuryHeader';
import LuxuryHeroBanner from '../components/luxury/LuxuryHeroBanner';
import LuxuryBrandRow from '../components/luxury/LuxuryBrandRow';
import LuxuryFeaturedCollections from '../components/luxury/LuxuryFeaturedCollections';
import LuxurySmartFeatures from '../components/luxury/LuxurySmartFeatures';
import LuxuryStyleCuration from '../components/luxury/LuxuryStyleCuration';
import ExclusiveAccessBanner from '../components/luxury/ExclusiveAccessBanner';

// Import the luxury logo
import ImageAssets from '../utils/imageAssets';

const LuxuryLogo = ImageAssets.appLogos.luxery;

const LuxuryScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current; // Initial value for opacity: 0

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setLoading(false);
      Animated.timing(
        fadeAnim,
        {
          toValue: 1,
          duration: 1000, // 1 second fade in
          useNativeDriver: Platform.OS !== 'web',
        }
      ).start();
    }, 1500);
  }, [fadeAnim]);

  if (loading) {
    return (
      <View style={[luxuryStyles.loadingContainer, { backgroundColor: '#111' }]}>
        <ActivityIndicator size="large" color={'gold'} />
        <Text style={[luxuryStyles.loadingText, { color: 'silver' }]}>Loading Luxury Experience...</Text>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={['#1a1a1a', '#333333']} // Dark metallic grey to a slightly lighter dark grey
      style={luxuryStyles.container}
    >
      <LuxuryHeader navigation={navigation} logoSource={LuxuryLogo} />
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={luxuryStyles.scrollViewContent}
        style={{opacity: fadeAnim}}
      >

        {/* Hero Banner */}
        <LuxuryHeroBanner navigation={navigation} />

        {/* Brand Showcase */}
        <LuxuryBrandRow navigation={navigation} />

        {/* Featured Luxury Collections */}
        <LuxuryFeaturedCollections navigation={navigation} />

        {/* Smart Luxury Features */}
        <LuxurySmartFeatures navigation={navigation} />

        {/* Style Curation Section */}
        <LuxuryStyleCuration navigation={navigation} />

        {/* Exclusive Access Banner */}
        <ExclusiveAccessBanner navigation={navigation} />

      </Animated.ScrollView>
    </LinearGradient>
  );
};

// --- Luxury Specific Styles (shared across components or for main screen layout) ---
const luxuryStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    marginTop: 10,
  },
  scrollViewContent: {
    paddingBottom: 20,
  },
});

export default LuxuryScreen;