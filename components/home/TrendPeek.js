import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const TrendPeek = ({ navigation }) => {
  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'Your 2026 Trend Peek' });
  };

  return (
    <View style={styles.container}>
      <SectionHeader title="YOUR 2026 TREND PEEK" onViewAll={handleViewAll} />
      <Text style={styles.subtitle}>Oversized Kurtas</Text>
      <View style={styles.bannerContainer}>
        <Pressable onPress={() => navigation.navigate('ViewAllProductsScreen', { title: "Oversized Kurtas", searchTerm: "Oversized Kurtas" })}>
            <Image
            source={ImageAssets.WomensWear.womens16_3}
            style={styles.image}
            />
        </Pressable>
        <Pressable onPress={() => navigation.navigate('ViewAllProductsScreen', { title: "Men's Ethnic Wear", searchTerm: "Men's Ethnic Wear" })}>
            <Image
            source={ImageAssets.MensWear.mens21_3}
            style={styles.image}
            />
        </Pressable>
      </View>
      <Ionicons name="flower-outline" size={24} color="#A9A9A9" style={styles.icon} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#F5F5DC',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    fontFamily: 'serif',
  },
  subtitle: {
    fontSize: 18,
    color: '#555',
    marginBottom: 10,
    fontFamily: 'serif',
  },
  bannerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  image: {
    width: '48%',
    height: 250,
    borderRadius: 10,
  },
  icon: {
    marginTop: 10,
  },
});

export default TrendPeek;